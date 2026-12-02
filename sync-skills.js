#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sources from './sync-config.js';

const root = dirname(fileURLToPath(import.meta.url));
const token = execFileSync('gh', ['auth', 'token'], { encoding: 'utf8' }).trim();
const repoFilter = process.argv[2];
const symlinkMode = '120000';

async function github(path, accept) {
  const response = await fetch(`https://api.github.com${path}`, {
    headers: { Accept: accept, Authorization: `Bearer ${token}`, 'X-GitHub-Api-Version': '2022-11-28' },
  });
  if (!response.ok) throw new Error(`${path}: ${response.status} ${response.statusText}`);
  return response;
}

const json = async path => (await github(path, 'application/vnd.github+json')).json();
const raw = async path => Buffer.from(await (await github(path, 'application/vnd.github.raw')).arrayBuffer());

for (const { repo, branch: pinnedBranch, skills } of sources) {
  if (repoFilter && !repo.includes(repoFilter)) continue;

  const branch = pinnedBranch ?? (await json(`/repos/${repo}`)).default_branch;
  console.log(`Syncing ${repo}@${branch}`);
  const { commit } = await json(`/repos/${repo}/branches/${branch}`);
  const { tree, truncated } = await json(`/repos/${repo}/git/trees/${commit.sha}?recursive=1`);
  if (truncated) throw new Error(`${repo}: git tree is truncated, cannot sync safely`);

  const license = tree.find(({ type, path }) => type === 'blob' && /^licen[sc]e(\.(md|txt))?$/i.test(path));
  if (license) {
    await mkdir(join(root, 'licenses'), { recursive: true });
    await writeFile(join(root, 'licenses', `${repo.replace('/', '__')}.txt`), await raw(`/repos/${repo}/git/blobs/${license.sha}`));
  }

  for (const { name, category, path: skillPath = `skills/${name}`, exclude = [] } of skills) {
    const prefix = `${skillPath}/`;
    const blobs = tree.filter(
      ({ type, mode, path }) =>
        type === 'blob' &&
        mode !== symlinkMode &&
        path.startsWith(prefix) &&
        !exclude.some(excluded => path.startsWith(`${prefix}${excluded}`)),
    );
    if (!blobs.length) {
      console.warn(`  ! ${name}: ${skillPath} not found`);
      continue;
    }

    const target = join(root, 'skills', category, name);
    await rm(target, { recursive: true, force: true });

    await Promise.all(
      blobs.map(async ({ path, sha }) => {
        const destination = join(target, path.slice(prefix.length));
        await mkdir(dirname(destination), { recursive: true });
        await writeFile(destination, await raw(`/repos/${repo}/git/blobs/${sha}`));
      }),
    );
    console.log(`  + ${category}/${name} (${blobs.length} files)`);
  }
}
