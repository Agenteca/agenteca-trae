// Static validation of the package, with no dependency: run by CI and before each release.
import { existsSync, readFileSync } from 'node:fs';

const errors = [];
const check = (ok, message) => {
  if (!ok) errors.push(message);
};
const read = (file) => {
  if (!existsSync(file)) {
    errors.push(`${file}: missing file`);
    return '';
  }
  return readFileSync(file, 'utf8');
};
const frontmatter = (text) => /^---\n([\s\S]*?)\n---\n/.exec(text)?.[1] ?? '';

const manifest = read('apm.yml');
const version = /^version: (\S+)$/m.exec(manifest)?.[1];
check(/^name: agenteca$/m.test(manifest), 'apm.yml: name must be "agenteca"');
check(/^\d+\.\d+\.\d+$/.test(version ?? ''), 'apm.yml: version must be x.y.z');
check(/^targets: \[trae\]$/m.test(manifest), 'apm.yml: targets must be [trae]');
check(read('.apm/skills/hub/SKILL.md').includes('--tool trae'), 'skills/hub: installs must name --tool trae');
// The MCP server is the hosted Agenteca server: nothing is started on the user's computer.
check(/transport: http\n\s+url: https:\/\/agenteca\.org\/mcp$/m.test(manifest), 'apm.yml: the agenteca MCP server must be https://agenteca.org/mcp over http');
// The skill pins the version of ahub it runs.
const pins = [...read('.apm/skills/hub/SKILL.md').matchAll(/@agenteca\/cli@([^\s`]+)/g)].map((m) => m[1]);
check(pins.length > 0 && pins.every((v) => /^\d+\.\d+\.\d+$/.test(v)) && new Set(pins).size === 1, 'skills/hub: @agenteca/cli must be pinned to one exact version');

const skill = frontmatter(read('.apm/skills/hub/SKILL.md'));
check(/^name: hub$/m.test(skill), 'skills/hub: name must be "hub"');
check(/^description: .{40,}$/m.test(skill), 'skills/hub: description missing or too short');

const command = read('.apm/prompts/hub.prompt.md');
check(/^description: .+$/m.test(frontmatter(command)), 'prompts/hub: description missing');
check(command.includes('$ARGUMENTS'), 'prompts/hub: $ARGUMENTS missing');

const changelog = read('CHANGELOG.md');
check(changelog.includes(`## [${version}]`) || changelog.includes('## [Unreleased]'), `CHANGELOG.md: no entry for ${version}`);

if (errors.length > 0) {
  console.error(errors.map((e) => `✗ ${e}`).join('\n'));
  process.exit(1);
}
console.log(`✓ agenteca ${version} for TRAE`);
