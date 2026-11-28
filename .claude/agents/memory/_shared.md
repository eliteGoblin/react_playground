# Shared lessons

- **Run a bug before you describe its symptom.** The lesson 5 drill answer claimed an infinite loop; a test showed that the rows delete themselves and rendering then stops. Check each "what happens" claim in a lesson or drill answer with a test first.
- **Git identity may not be set on a machine.** `git config user.email` was empty on the WSL machine. Commit with `git -c user.name=eliteGoblin -c user.email=<the no-reply address in CLAUDE.md>`, so no personal address is published.
