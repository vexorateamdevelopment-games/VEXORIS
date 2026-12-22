# VEXORIS - Obsidian Arena (a VAYNEX game)

A one-versus-one fighting game that runs in the browser. No installs, no servers, no network requests.

## Files
- `index.html` - the page structure (unchanged from the original)
- `style.css` - all styling (identical to the original `<style>` block)
- `game.js` - all game code (original script plus a small save-file safety check)
- `vercel.json` - security headers used when hosted on Vercel
- `.gitignore` - keeps secrets and junk out of GitHub

## Run it
1. Install VS Code and the "Live Server" extension.
2. Open this folder in VS Code, right-click `index.html`, choose "Open with Live Server".
   (You can also double-click `index.html`, but accounts need a secure page: http://127.0.0.1 or https.)

## Privacy and accounts (important)
Saves, XP and "accounts" live only in the player's own browser (localStorage). There is no server.
Do not use a real password you use elsewhere: it protects the profile on this device only.

## Upload to GitHub
1. Create a new empty repository on github.com (do not add a README there).
2. In this folder run:
   git init
   git add .
   git commit -m "VEXORIS first release"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
3. Never commit .env files, keys or exported save files (.gitignore already blocks them).

## Deploy on Vercel
Import the repository in Vercel, Framework "Other", no build command. `vercel.json` adds the headers.
If you embed the game in your VAYNEX website, change `frame-ancestors 'self'` in `vercel.json` to
`frame-ancestors 'self' https://YOUR-VAYNEX-SITE`, otherwise the frame stays blank.
