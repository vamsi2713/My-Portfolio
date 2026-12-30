export const contribution = {
  organization: 'Othor AI',
  title: 'Strengthen environment diagnostics',
  pullRequest: 35,
  url: 'https://github.com/othorai/othor-ai/pull/35',
  status: 'Closed',
  summary: 'Improved the Python diagnostic utility so it catches unsupported Docker setups and invalid host-port configuration before local services start.',
  changes: [
    { title: 'Container prerequisites', detail: 'Improved Docker and Docker Compose version validation and WSL2 detection.' },
    { title: 'Host-port configuration', detail: 'Checked host-port availability and validated overrides, valid ranges, and duplicate assignments.' },
    { title: 'Test coverage', detail: 'Used mocked unit tests to exercise command execution, platform detection, and port-checking scenarios.' },
  ],
  focusedTests: 32,
  checks: ['Ruff', 'mypy', 'SPDX'],
  stack: ['Python', 'Pytest', 'Git', 'GitHub'],
} as const
