# Browser Extensions

A small collection of browser extensions for Firefox, Waterfox and Chromium-based browsers (Chrome, Edge, Brave). Each extension shares one source folder and manifest across browsers.

## Chromium-based browsers (Chrome, Edge, Brave)

1. Clone this repository or download it from [GitHub](https://github.com/chanuar/browser-extensions) using **Code → Download ZIP**, then extract it.
2. Open `chrome://extensions`, `edge://extensions` or `brave://extensions`, depending on your browser.
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the extension's folder containing `manifest.json`, such as `youtube-cleaner`. Repeat for each extension you want to install.

Keep the folders on your computer. After updating the files, click **Reload** on the extension's card and refresh any affected tabs.

`youtube-cleaner` automatically removes Shorts and Games from YouTube. You can also click its toolbar button to clean the current YouTube tab.

### GitLab Deploy Focus

Follow the [setup instructions](gitlab-deploy-focus/README.md) to customize the placeholder URL (`https://git.x.com/*`) and job name, then load the `gitlab-deploy-focus` folder. On job pages, it automatically activates when the job heading is exactly `deploy_main` and a **Run job** button is present. It makes that button large and red and hides the other buttons, including links styled as buttons. Ordinary navigation links remain available.

The original **Run job** action still requires your click. Other jobs are unchanged, and the normal UI returns when **Run job** disappears. Matching uses the English **Run job** label. To show all controls again, disable the extension from your browser's extensions page and reload the GitLab tab.

Use the extension folder, not the `.xpi` file. Chrome may warn about the Firefox-only `browser_specific_settings` key; it ignores that key. The shared background configuration requires Chromium 121+ and Firefox/Waterfox based on Firefox 121+.

## Firefox / Waterfox installation

I'm using **Waterfox** with extension signature verification disabled:

```text
xpinstall.signatures.required = false
```

You can change this setting from `about:config`.

Standard Firefox requires signed extensions for permanent installation; for temporary testing, open `about:debugging`, select **This Firefox**, then **Load Temporary Add-on** and choose the extension's `manifest.json`.

> **Important:** The `.xpi` must be created **from inside the extension's folder**, not from outside it. The `manifest.json` needs to be at the root of the `.xpi`.

For example:

```bash
cd youtube-cleaner
zip -r ../youtube-cleaner.xpi .
```

Do **not** do this from the parent directory:

```bash
zip -r my-extension.xpi my-extension/
```

Then, in Waterfox:

1. Go to `about:addons`.
2. Click the settings/gear icon.
3. Select **Install Add-on From File…**
4. Select the `.xpi` file.

These extensions are mainly for personal use and aren't published on the Firefox Add-ons store (I'm too lazy for that and I just wanted some extensions for myself).
