chrome.action.onClicked.addListener(async (tab) => {
  if (!tab.id) return;

  try {
    await chrome.tabs.sendMessage(tab.id, {
      action: "clean-youtube",
    });
  } catch (error) {
    console.error("Could not clean YouTube:", error);
  }
});
