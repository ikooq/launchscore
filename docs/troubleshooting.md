# Troubleshooting

This guide covers common problems when installing or running launchscore.

## The skill is not found by your agent

1. Run the install command from the README again and check for errors.
2. Restart your coding agent so it reloads its available skills.
3. Confirm that you are asking from inside the repository you want to launch.
4. Check that your agent version supports skills installed with `npx skills`.

## The Launch Score looks incomplete

1. Check whether the output says the score is partial.
2. Some GitHub metadata checks need the `gh` CLI to be installed and signed in.
3. Run `gh auth status` to confirm your login, then run the audit again.
4. Use the strict option described in the README if you want missing checks to count as failures.

## The demo or social preview does not render

1. Confirm that Node 18 or newer is installed.
2. Check that the commands listed for the demo still work when you run them by hand.
3. Look at the files written to the `launch/` folder and review any error output there.
4. Make sure the project builds before recording, so the demo shows a working state.

## Reporting a problem

Open an issue with your operating system, Node version, the agent you used, the command or prompt you ran, and the full error message. Remove tokens and other secrets before posting.
