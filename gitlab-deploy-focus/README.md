# GitLab Deploy Focus

When a pipeline reaches its manual deploy job, this extension gives **Run job** the whole stage. Other buttons disappear until the action is gone. Ordinary navigation links remain available.

## Set it up

1. In `manifest.json`, replace the example GitLab host with yours. Keep the trailing `/*`.
2. In `focus.js`, set the exact job name. The default is `deploy_main`.
3. Follow the [browser installation steps](../README.md) and load this folder.

The job page needs the English **Run job** label. You launch the job yourself. To restore the original controls, disable the extension and refresh the tab.
