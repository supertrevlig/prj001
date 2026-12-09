# prj001

A Cloudflare Worker written in TypeScript, deployed with the `cf` CLI.

When interacting with Cloudflare, always use the `cf` CLI.

MUST always ask before:

- a git commit
- a git push
- touching a file ignored by git
- any remote interaction with Cloudflare

ALWAYS run before a commit:

- `npm run check` and `npm test`

WHEN using the Cloudflare CLI `cf`:

- Don't guess commands: `cf cli search "<task>"`, then `--help` or
  `cf schema <command>`.
- Docs: `cf docs search "<question>"`, then fetch the URL as Markdown.
- Preview mutations with `--dry-run`; destructive commands abort without
  `--force` in a non-interactive shell.
- Results are JSON on stdout, messages and pagination on stderr — don't merge
  them with `2>&1` when piping to `jq`.
- Keep search queries free of account IDs, domains, tokens, and names.
