console.log("youtube-cleaner: Removing Shorts and Games from Youtube...");
function removeShorts() {
  document
    .querySelectorAll('a#endpoint[title="Shorts"]')
    ?.forEach((el) => el.closest("ytd-guide-entry-renderer")?.remove());

  document
    .querySelectorAll("ytd-rich-shelf-renderer[is-shorts]")
    .forEach((el) => el.closest("ytd-rich-section-renderer")?.remove());
}

function removeGames() {
  document.querySelectorAll("ytd-rich-section-renderer").forEach((section) => {
    if (section.querySelector('a[href="/playables"]')) {
      section.remove();
    }
  });
}

function cleanYoutube() {
  removeShorts();
  removeGames();
}

cleanYoutube();

let cleanScheduled = false;

function scheduleClean() {
  if (cleanScheduled) {
    return;
  }
  console.log("youtube-cleaner: cleaning scheduled due to DOM mutation...");

  cleanScheduled = true;

  requestAnimationFrame(() => {
    cleanScheduled = false;
    cleanYoutube();
  });
}

const observer = new MutationObserver(scheduleClean);

observer.observe(document.documentElement, {
  childList: true,
  subtree: true,
});

browser.runtime.onMessage.addListener((message) => {
  if (message.action === "clean-youtube") {
    cleanYoutube();
  }
});
