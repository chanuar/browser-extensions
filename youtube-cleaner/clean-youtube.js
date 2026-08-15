
console.log("youtube-cleaner: Removing Shorts and Games from Youtube...");
function removeShorts() {
    document.querySelectorAll('a#endpoint[title="Shorts"]')?.forEach(el => el.closest('ytd-guide-entry-renderer')?.remove());

    document
        .querySelectorAll('ytd-rich-shelf-renderer[is-shorts]')
        .forEach(el => el.closest('ytd-rich-section-renderer')?.remove());
}

function removeGames() {
    document.querySelectorAll('ytd-rich-section-renderer').forEach(section => {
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


browser.runtime.onMessage.addListener((message) => {
    if (message.action === "clean-youtube") {
        cleanYoutube();
    }
});