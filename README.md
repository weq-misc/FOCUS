# FOCUS v4

## Install / update
1. Export a JSON backup from your current FOCUS app before replacing files.
2. Extract this ZIP.
3. Replace the files in the root of your existing GitHub Pages `FOCUS` repository with these files.
4. Keep GitHub Pages pointed at `main` / root.
5. Open https://weq-misc.github.io/FOCUS/ in Safari and refresh. If the old version remains cached, close the tab and reopen; service-worker cache may take a moment to update.

## Data safety
FOCUS stores data in this browser's local storage. It does not sync across devices. Use the ↥ button to export a JSON backup. The ↧ button imports a FOCUS JSON backup and replaces current data after confirmation.

This version includes a manual backup import/export flow. Because the previous v3 source files were not available in this build session, it cannot guarantee an automatic v3 localStorage migration. Export v3 data first; if you have a v3 JSON backup, try importing it. If its format is different, send the old ZIP or backup and it can be adapted safely.

AI features create prompts for ChatGPT; no paid API key is used. Reminders/background notifications are intentionally not promised in this lightweight version.


## AI task assistant
The AI Assistant tab uses a free ChatGPT-assisted workflow: describe your day, copy the generated prompt into ChatGPT, ask it to return only the requested JSON, then paste that JSON back into FOCUS. Imported tasks are added to the existing task list; they do not overwrite existing tasks. This does not use an API key or automatically connect to a ChatGPT account.
