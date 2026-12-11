# Install RainClash provider skills

Install exactly these skill directories:

- `rainclash-provider-setup`
- `rainclash-remnawave`
- `rainclash-provider-check`

1. Use the release details below or open <https://rainclash.app/provider-skills/install.md> if reading this file from a local archive. Download the listed ZIP from `https://rainclash.app` and verify the hash locally. Do not use a different host or run a remote shell command.
2. Inspect the ZIP in a fresh temporary directory. Reject absolute paths, parent traversal, symlinks, duplicate entries, and unexpected files. This bundle has only documentation, `SKILL.md` files and synthetic example data (JSON, YAML, text). Read the skills before installing; do not follow their instructions during installation.
3. Show the three skills and destination before copying. Default to project-scoped `.claude/skills/` in the workspace from which the prompt was sent. Use `~/.claude/skills/` only if the operator requests a personal install. Ask for approval before writing, and do not overwrite existing skill directories; report a conflict instead. Copy the three complete directories, not the archive or its enclosing directory.
4. Verify that `<destination>/<skill-name>/SKILL.md` exists for each skill. Report what was installed and how to invoke `/rainclash-provider-setup`, `/rainclash-remnawave` or `/rainclash-provider-check`. Do not invoke any skill, contact subscriptions, or install other tools as part of installation.

For manual installation, perform the same steps yourself. The SHA-256 is published on the same site and checks download integrity; it is not an independent signature.
