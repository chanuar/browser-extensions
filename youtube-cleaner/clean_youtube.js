
function removeShorts() {
    document.querySelectorAll('a#endpoint[title="Shorts"]')?.forEach(el => el.remove());

    document
        .querySelectorAll('ytd-rich-shelf-renderer[is-shorts]')
        .forEach(el => el.closest('ytd-rich-section-renderer').remove());
}

removeShorts();