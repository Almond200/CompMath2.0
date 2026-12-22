# Instructions for agents (Codex reads this file first)

1. **Read [WHO-DOES-WHAT.md](WHO-DOES-WHAT.md) before you start.** It is the one place that records which agent is doing which work. Add your row there when you start a piece of work, and update it when you open a pull request, finish or stop.
2. **Then follow [CLAUDE.md](CLAUDE.md), including "check only what changed".** Its rules are the repository's rules for every agent, whatever their name: the handoff rule, the checks, the shared files and the copyright rule for the supplied PDFs.
3. **Work on a `codex/` branch.** Before you push, fetch `main` and check for Claude's newest changes. Open a pull request with a description, and merge your own pull request right after each chapter, once `main` is pulled in and the checks that apply have passed in your session; don't wait for GitHub's (WHO-DOES-WHAT.md, "Standing arrangements").
