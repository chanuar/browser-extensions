console.log("youtube-cleaner: Removing Shorts and Games from Youtube...");

function removeShorts() {
  document
    .querySelectorAll('a#endpoint[title="Shorts"]')
    .forEach((el) => el.closest("ytd-guide-entry-renderer")?.remove());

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

let timer;

function scheduleClean() {
  clearTimeout(timer);

  timer = setTimeout(() => {
    console.log("youtube-cleaner: cleaning due to DOM mutation...");
    cleanYoutube();
  }, 250);
}

const relevantSelector =
  "ytd-rich-section-renderer, " +
  "ytd-rich-shelf-renderer, " +
  "ytd-guide-entry-renderer, " +
  "ytd-mini-guide-entry-renderer";

const observer = new MutationObserver((mutations) => {
  const relevant = mutations.some((mutation) =>
    [...mutation.addedNodes].some((node) => {
      if (!(node instanceof HTMLElement)) {
        return false;
      }

      return (
        node.matches(relevantSelector) || node.querySelector(relevantSelector)
      );
    }),
  );

  if (relevant) {
    scheduleClean();
  }
});

observer.observe(document.documentElement, {
  childList: true,
  subtree: true,
});

browser.runtime.onMessage.addListener((message) => {
  if (message.action === "clean-youtube") {
    cleanYoutube();
  }
});
