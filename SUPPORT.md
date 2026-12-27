# Support

## Before opening an issue

1. Confirm that Node.js 18 or newer is installed with `node --version`.
2. Reinstall the skill with `npx skills add ikooq/launchscore`, then restart your coding agent.
3. If the Launch Score is marked as partial, run `gh auth login` and score the repository again.
4. Review the generated `launch/` folder and the README diff before keeping any changes. LaunchScore drafts launch posts for review and does not publish them.

## Reporting a problem

Open an issue in this repository and include:

- Your operating system and Node.js version.
- The coding agent you used, such as Claude Code, Codex, Cursor, or Gemini CLI.
- The command or prompt that started the run.
- The relevant score output or error message, with tokens and private repository details removed.
- Whether the problem happened during scoring, the README rewrite, the demo GIF, or the launch drafts.

For a scoring question, include the category you expected to score differently and the evidence in the repository that supports that expectation.
