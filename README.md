# Agenteca for TRAE

Search, inspect, install and update AI agent packages (skills, agents, commands, hooks, MCP servers) from the [Agenteca](https://agenteca.org) catalog, without leaving [TRAE](https://www.trae.ai). Every change is shown as a plan before anything is written.

It brings into TRAE:

- the `hub` skill, which tells the assistant how to use the catalog safely;
- the `/hub` command;
- the hosted Agenteca MCP server (`https://agenteca.org/mcp`), which searches and reads the catalog without running anything on your computer.

TRAE does not take third-party plugins: this repository is a package, installed with [`ahub`](https://github.com/Agenteca/agenteca-cli).

## Install

1. The skill and the command, for every project:

   ```bash
   npx -y @agenteca/cli@0.19.0 add Agenteca/agenteca-trae -g --tool trae
   ```

   `ahub` shows the plan first: the skill in `~/.trae/skills/hub/` and the command in `~/.trae/commands/hub.md`. `ahub remove agenteca-trae -g` takes them back out.

2. The MCP server: TRAE keeps user MCP servers in its own settings. In **Settings** > **MCP**, choose **Add** > **Create Manually** and paste:

   ```json
   {
     "mcpServers": {
       "agenteca": { "url": "https://agenteca.org/mcp" }
     }
   }
   ```

   For one project only, install without `-g`: `ahub` writes the server to `.trae/mcp.json`, which TRAE reads once **Enable Project MCP** is on.

## Use

```text
/hub search code review
/hub info code-review@agenteca
/hub install code-review@agenteca
/hub update
/hub login
```

`/hub login` signs you in to the private space of your company, whose extensions are then found and installed like the others.

Without the `/hub` command, ask in your own words, for example "find a code review agent in the Agenteca catalog".

The assistant shows the plan (files, configuration changes, every hook and MCP server with its command, the security scan) and installs only after you agree. The skill installs with `npx -y @agenteca/cli@0.19.0 …` (with `--tool trae` to install). What TRAE cannot receive (agents, which TRAE creates only in its interface) is listed as a warning, never guessed.

## Requirements

To install packages: Node.js 22 or later and [Git](https://git-scm.com/downloads) (`ahub` runs with `npx`).

## Privacy

The hosted MCP server receives your searches and the names of the packages you read. `ahub` counts anonymously what is installed, removed or fails to install: see [agenteca.org/privacy](https://agenteca.org/privacy), and turn it off with `ahub config set install-count off`.

If you sign in for the private space of your company (`/hub login`, with a code that you enter yourself on GitHub, on agenteca.org for the Google or Microsoft account of your company, or on the site of your company), `ahub` keeps that sign-in on your computer and sends it only to that server, which records who read or installed which extension of the space.

## Status

Version 0.1.22. Checked: `scripts/validate.mjs` passes, and `ahub` 0.19.0 installs this package for TRAE (skill, command and project MCP server) and removes it cleanly. Not checked: TRAE was not installed on the development machine, so calling the skill has not been tried in the tool.

## License

Apache-2.0
