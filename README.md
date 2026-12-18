# Emmanuel’s desktop

Open **Emmanuel.code-workspace** in VS Code. Press **Ctrl+Shift+B** to run the preview task. This Windows working copy already includes the installed packages. On a new machine, install Node 22 or newer and run `npm ci` in the project folder first.

You can also run each command in the VS Code terminal. On Windows, use `npm.cmd` if PowerShell blocks the npm script.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts a local website with live updates |
| `npm test` | Checks local assets, URLs, flippers and game progression |
| `npm run build` | Produces the static site in dist and an RSS feed |
| `npm run preview` | Serves the most recent production build |
| `npm run story -- 42` | Imports issue 42 locally for review if it is a new reader story |

Start with [the walkthrough](WALKTHROUGH.md). The existing GitHub Pages workflow deploys pushes to main. Keep experiments on a separate branch until you are ready.
