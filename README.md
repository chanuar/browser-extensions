# ![Browser Extensions](assets/toolbar.svg)

Three small fixes for tabs I open a lot.

- **[YouTube Cleaner](youtube-cleaner/)** hides Shorts and Games on YouTube. Click the toolbar icon to clean the current tab again.
- **[GitLab Deploy Focus](gitlab-deploy-focus/README.md)** highlights **Run job** on a matching manual deploy job. Set your GitLab host and job name before installing.
- **[Anime Checker](anime-checker/)** checks whether AnimeAV1 is responding when you open its toolbar popup.

## Try one

Clone the repository or download and extract the ZIP, then choose one extension.

**Chrome, Edge or Brave.** Open the extensions page, enable **Developer mode**, choose **Load unpacked** and select the folder containing the extension's `manifest.json`. Keep that folder in place. Reload the extension and refresh the tab after editing.

**Firefox or Waterfox.** Open `about:debugging`, choose **This Firefox**, then **Load Temporary Add-on** and select the manifest. A permanent install in standard Firefox requires a signed package. The shared background configuration for YouTube Cleaner targets Chromium 121+ and Firefox/Waterfox based on Firefox 121+.

For browsers that accept the packaged builds, open `about:addons` and choose **Install Add-on From File**. Each `.xpi` has its manifest at the root. The [packaging script](build-xpi.ps1) lives alongside the source.
