# GitLab Deploy Focus

Automatically hides other buttons and makes **Run job** large and red on the selected GitLab job page.

Before installing:

- In `manifest.json`, replace `https://git.x.com/*` with your GitLab URL, keeping `/*` at the end.
- In `focus.js`, replace `deploy_main` with your exact job name if different.

Load this folder from your browser's extensions page using **Developer mode → Load unpacked**. After changes, reload the extension and refresh the GitLab tab. Requires the English **Run job** label.
