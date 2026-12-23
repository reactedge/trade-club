---
name: project-setup
description: Check TradeHome's frontend formatting files during project setup or when troubleshooting VS Code, Prettier or EditorConfig. Report missing files by path.
---

# Project setup

Run this check from the repository root and report every missing file. If all five files exist, confirm that in one sentence.

```sh
for file in .vscode/settings.json .vscode/extensions.json .editorconfig .prettierrc.json .prettierignore; do
  path="nextjs-frontend/$file"
  if [ ! -f "$path" ]; then
    printf 'Missing %s\n' "$path"
  fi
done
```

For format-on-save issues, check that VS Code has opened `nextjs-frontend` as a workspace folder and that the extensions recommended in its `.vscode/extensions.json` are enabled. File presence alone cannot confirm editor behavior.

Keep setup checks read-only unless the user requests changes. Preserve existing launch configurations and avoid reformatting unrelated files.
