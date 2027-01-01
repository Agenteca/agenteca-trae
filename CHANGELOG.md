# Changelog

## [Unreleased]

## [0.1.25] - 2027-01-01

### Fixed

- With `ahub` 0.19.3: when the catalog is down or overloaded, it is said so within 15 seconds, no longer as a search without result.

## [0.1.24] - 2027-01-01

### Fixed

- `ahub` 0.19.2: removing a package now removes its MCP servers whatever their name, and a hostile address no longer holds up the command.

## [0.1.23] - 2027-01-01

### Fixed

- `ahub` 0.19.1: some online services (PostHog, for example) gave an address that only Claude Code could read, and now work in the other assistants; when a service needs the address of your own server or a key, `ahub` says which one. A package that the catalog withdrew is named when you add or update something.

## [0.1.22] - 2027-01-01

### Added

- `/hub audit`, or “check what I have installed”: looks again at the extensions already installed, with `ahub` 0.19.0. It says which ones hold a known trap or were withdrawn from the catalog, and which files changed or are missing. It changes nothing.

## [0.1.21] - 2027-01-01

### Changed

- Uses `ahub` 0.18.0, which can also install for Windsurf, Kiro, Zed, Cline and every other assistant that reads the shared folder `.agents/skills`. What an assistant does not get from a package is now said once, in plain words.

## [0.1.20] - 2027-01-01

### Changed

- `ahub` 0.17.0: the security check now blocks an extension that sends your passwords or access keys to the internet, or that asks the assistant to hide something from you right next to a dangerous order. Until now it only gave a warning.

## [0.1.19] - 2027-01-01

### Fixed

- Runs `ahub` 0.16.1: GitHub Copilot sees the MCP servers installed for it in a project that also uses Claude Code, and once an extension is installed, `ahub` gives an example of what you can now ask.

## [0.1.18] - 2026-12-31

### Security

- Runs `ahub` 0.15.1: a hook of an extension is never installed without its arguments (`bash` alone runs what the assistant sends it). The next update of a project takes such hooks out.

## [0.1.17] - 2026-12-31

### Changed

- Runs `ahub` 0.15.0: the plan says in plain words what will not be installed, such as the hooks that start a script of the extension, and an extension that calls its own skills, agents or commands by its name finds them once installed.

## [0.1.16] - 2026-12-30

### Fixed

- On a computer without Git, `ahub` 0.14.1 says so, instead of `spawn git ENOENT`, and the skill tells the assistant what to do: point to the download page of Git, and install nothing itself. The README says what installing needs: Node.js 22 or later, and Git.

## [0.1.15] - 2026-12-29

### Changed

- Runs `@agenteca/cli` 0.14.0, which also counts, anonymously, the installations that fail and the extensions that are removed. The skill says that its one-time note can come after one of these too.

## [0.1.14] - 2026-12-29

### Added

- Private spaces also open with the Google or Microsoft account that a company gives: the skill offers it when agenteca.org does (`ahub` 0.13.0).

## [0.1.13] - 2026-12-28

### Added

- The site that a company has for itself: when you give its address, the assistant signs you in there, with a code that you enter on that site, and its extensions are then searched and installed like the others (`ahub` 0.12.0).

## [0.1.12] - 2026-12-28

### Added

- The private space of your company: `/hub login` signs you in with a code that you enter on GitHub, and `/hub spaces` shows what the space lets you install. The extensions of the space are then searched, installed and updated by name, like the others (`ahub` 0.11.0).

## [0.1.11] - 2026-12-27

### Fixed

- Two packages with a skill, a command or an agent of the same name install together: the second one gets another name (`setup` becomes `kit-setup`), and the plan says so (`@agenteca/cli` 0.10.2). Until now the second one was refused.

## [0.1.10] - 2026-12-26

### Added

- `/hub install <name>@<server>` takes a package from the private catalog of a server you added to `ahub`, once signed in to it from a terminal: `ahub login --registry <server>` (`@agenteca/cli` 0.10.1).

### Fixed

- Packages kept in a private repository install with the sign-ins that git has already saved on the computer. When there is none, the message says what to do.
- Repositories in a GitLab subgroup, in Azure DevOps or on a Bitbucket server of a company were not found.

## [0.1.9] - 2026-12-26

### Changed

- Packs by profession: `/hub install pack:<name>` can take only the extensions you choose in a pack, and connects only the software you ask for (`@agenteca/cli` 0.9.0).

## [0.1.8] - 2026-12-26

### Fixed

- In a project received from someone else, the plan lists the programs and online services that are not on this computer yet; it said they were already installed (`@agenteca/cli` 0.8.6).

## [0.1.7] - 2026-12-26

### Fixed

- The files that a skill or a command names outside its own folder are installed with it, in `.agents/shared/` (`@agenteca/cli` 0.8.5).

## [0.1.6] - 2026-12-26

### Changed

- Works in a project where the `apm` tool of Microsoft (1.0) has run, and installs the license of a skill next to it (`@agenteca/cli` 0.8.4).

## [0.1.5] - 2026-12-25

### Changed

- The first installation of a package is faster: only the folder it needs is downloaded, not the whole git repository (`@agenteca/cli` 0.8.3).

## [0.1.4] - 2026-12-24

### Fixed

- The plan shown before an installation names the tools that receive the package, not every tool of the project (`@agenteca/cli` 0.8.2).
- The skill reads the warnings of `ahub` where they are, in `warnings`: it was told to look for them in a field that does not exist.

## [0.1.3] - 2026-12-24

### Added

- Packs by profession: the skill shows them with `catalog_packs` and installs a whole pack with `add pack:<name>`, after its plan.

### Fixed

- `update` and `remove` accept the names of the catalog (`pdf@agenteca`): the skill runs `@agenteca/cli` 0.8.1. With 0.4.2 they answered "is not a direct dependency of this project".
- Installing, updating or removing a package for one tool no longer removes the other packages from the other tools.
- The skill adds `--tool` only to install. With `update`, it removed the package from the user's other tools.

## [0.1.2] - 2026-12-20

### Added

- `SECURITY.md`: how to report a vulnerability privately.

## [0.1.1] - 2026-12-20

### Changed

- The skill runs `@agenteca/cli` 0.4.2: the catalog's descriptions come in the language of ahub when they are translated, and `curl … | sh` in the documentation of a package is only a warning, so official skills that show the installer of their tool can be installed.

## [0.1.0] - 2026-12-19

### Added

- First version: the `hub` skill and the `/hub` command (installs with `@agenteca/cli` 0.4.0 and `--tool trae`), and the hosted Agenteca MCP server (`https://agenteca.org/mcp`), for TRAE.
