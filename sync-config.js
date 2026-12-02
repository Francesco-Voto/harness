// Each entry is an upstream repo plus the skills to vendor into skills/<category>/<name>.
// `branch` defaults to the repo's default branch, `path` to skills/<name>.
// `exclude` lists path prefixes (relative to the skill) to leave out, e.g. nested plugin copies.
export default [
  {
    repo: 'github/awesome-copilot',
    skills: [
      { name: 'codeql', category: 'core' },
      { name: 'commit-message-storyteller', category: 'core' },
      { name: 'conventional-commit', category: 'core' },
      { name: 'dependabot', category: 'core' },
      { name: 'git-commit', category: 'core' },
      { name: 'git-flow-branch-creator', category: 'core' },
      { name: 'github-issues', category: 'core' },
      { name: 'github-release', category: 'core' },
      { name: 'create-agentsmd', category: 'plan' },
      { name: 'create-implementation-plan', category: 'plan' },
      { name: 'create-llms', category: 'plan' },
      { name: 'create-readme', category: 'plan' },
      { name: 'create-specification', category: 'plan' },
      { name: 'create-technical-spike', category: 'plan' },
      { name: 'create-tldr-page', category: 'plan' },
      { name: 'drawio', category: 'presentation-creation' },
    ],
  },
  {
    repo: 'Thinkscape/agent-thermos',
    skills: [{ name: 'thermos', path: 'packages/codex-thermos/skills/thermos', exclude: ['agents/'], category: 'development' }],
  },
  {
    repo: 'DietrichGebert/ponytail',
    skills: [{ name: 'ponytail-review', category: 'development' }],
  },
  {
    repo: 'upstash/context7',
    skills: [{ name: 'context7-mcp', category: 'core' }],
  },
  {
    repo: 'github/gh-stack',
    skills: [{ name: 'gh-stack', category: 'core' }],
  },
  {
    repo: 'mattpocock/skills',
    skills: [
      { name: 'grill-me', path: 'skills/productivity/grill-me', category: 'plan' },
      { name: 'grilling', path: 'skills/productivity/grilling', category: 'plan' },
      { name: 'grill-with-docs', path: 'skills/engineering/grill-with-docs', category: 'plan' },
      { name: 'domain-modeling', path: 'skills/engineering/domain-modeling', category: 'plan' },
      { name: 'wayfinder', path: 'skills/engineering/wayfinder', category: 'plan' },
      { name: 'research', path: 'skills/engineering/research', category: 'plan' },
      { name: 'prototype', path: 'skills/engineering/prototype', category: 'plan' },
      { name: 'to-spec', path: 'skills/engineering/to-spec', category: 'plan' },
      { name: 'to-tickets', path: 'skills/engineering/to-tickets', category: 'plan' },
      { name: 'implement', path: 'skills/engineering/implement', category: 'development' },
      { name: 'implement-spec', path: 'skills/engineering/implement-spec', category: 'development' },
    ],
  },
  {
    repo: 'anthropics/skills',
    skills: [{ name: 'frontend-design', category: 'web-development' }],
  },
  {
    repo: 'vercel-labs/agent-skills',
    skills: [{ name: 'web-design-guidelines', category: 'web-development' }],
  },
  {
    repo: 'mcollina/skills',
    skills: [
      { name: 'node', category: 'nodejs-development' },
      { name: 'fastify', category: 'nodejs-development' },
    ],
  },
  {
    repo: 'raineorshine/npm-check-updates',
    skills: [{ name: 'npm-check-updates', category: 'nodejs-development' }],
  },
  {
    repo: 'slidevjs/slidev',
    skills: [{ name: 'slidev', category: 'presentation-creation' }],
  },
  {
    repo: 'callstackincubator/agent-skills',
    skills: [
      { name: 'create-react-native-library', category: 'mobile-development' },
      { name: 'react-native-best-practices', category: 'mobile-development' },
      { name: 'react-native-brownfield-migration', category: 'mobile-development' },
      { name: 'react-navigation', category: 'mobile-development' },
      { name: 'upgrading-react-native', category: 'mobile-development' },
    ],
  },
  {
    repo: 'AvdLee/SwiftUI-Agent-Skill',
    skills: [{ name: 'swiftui-expert-skill', category: 'ios-development' }],
  },
  {
    repo: 'AvdLee/Swift-Concurrency-Agent-Skill',
    skills: [{ name: 'swift-concurrency', category: 'ios-development' }],
  },
  {
    repo: 'AvdLee/Core-Data-Agent-Skill',
    skills: [{ name: 'core-data-expert', path: 'core-data-expert', category: 'ios-development' }],
  },
  {
    repo: 'AvdLee/Xcode-Build-Optimization-Agent-Skill',
    skills: [
      { name: 'xcode-build-orchestrator', category: 'ios-development' },
      { name: 'xcode-build-benchmark', category: 'ios-development' },
      { name: 'xcode-build-fixer', category: 'ios-development' },
      { name: 'xcode-compilation-analyzer', category: 'ios-development' },
      { name: 'xcode-project-analyzer', category: 'ios-development' },
      { name: 'spm-build-analysis', category: 'ios-development' },
    ],
  },
  {
    repo: 'twostraws/Swift-Testing-Agent-Skill',
    skills: [{ name: 'swift-testing-pro', path: 'swift-testing-pro', exclude: ['skills/'], category: 'ios-development' }],
  },
  {
    repo: 'twostraws/SwiftData-Agent-Skill',
    skills: [{ name: 'swiftdata-pro', path: 'swiftdata-pro', category: 'ios-development' }],
  },
  {
    repo: 'efremidze/swift-architecture-skill',
    skills: [{ name: 'swift-architecture-skill', path: 'swift-architecture-skill', category: 'ios-development' }],
  },
  {
    repo: 'getsentry/MobileBuildMCP',
    skills: [
      { name: 'mobilebuildmcp', category: 'ios-development' },
      { name: 'mobilebuildmcp-cli', category: 'ios-development' },
    ],
  },
  {
    repo: 'android/skills',
    skills: [
      { name: 'android-cli', path: 'devtools/android-cli', category: 'android-development' },
      { name: 'navigation-3', path: 'navigation/navigation-3', category: 'android-development' },
      { name: 'testing-setup', path: 'testing/testing-setup', category: 'android-development' },
      { name: 'agp-9-upgrade', path: 'build-system/agp/agp-9-upgrade', category: 'android-development' },
      { name: 'jetpack-compose-performance', path: 'jetpack-compose/jetpack-compose-performance', category: 'android-development' },
    ],
  },
  {
    repo: 'Kotlin/kotlin-agent-skills',
    skills: [{ name: 'kotlin-tooling-agp9-migration', category: 'android-development' }],
  },
  {
    repo: 'aldefy/compose-skill',
    skills: [{ name: 'compose-expert', category: 'android-development' }],
  },
  {
    repo: 'chrisbanes/skills',
    skills: [{ name: 'kotlin-concurrency-and-flow', category: 'android-development' }],
  },
  {
    repo: 'gradle/gradle-skills',
    skills: [
      { name: 'gradle-best-practices', category: 'android-development' },
      { name: 'gradle-wrapper-upgrade', category: 'android-development' },
    ],
  },
  {
    repo: 'ilteoood/harness',
    skills: [
      { name: 'localhost-run', path: 'skills/core/localhost-run', category: 'core' },
      { name: 'react-frontend-development', path: 'skills/web-development/react-frontend-development', category: 'web-development' },
      { name: 'react-native-development', path: 'skills/mobile-development/react-native-development', category: 'mobile-development' },
    ],
  },
];
