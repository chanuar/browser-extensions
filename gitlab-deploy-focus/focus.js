(() => {
  const controls = 'button, a.btn, a[role="button"], input[type="submit"], input[type="button"], input[type="reset"], [role="button"]';
  const normalize = (text) => (text || "").replace(/\s+/g, " ").trim();

  function update() {
    const isDeploy = /\/-\/jobs\/\d+\/?$/.test(location.pathname) &&
      [...document.querySelectorAll('h1, h2, h3, [role="heading"]')]
        .some((heading) => normalize(heading.textContent) === "deploy_main");
    const buttons = [...document.querySelectorAll(controls)];
    const runButtons = isDeploy ? buttons.filter((button) =>
      normalize(button.textContent || button.value || button.getAttribute("aria-label")) === "Run job"
    ) : [];

    for (const button of document.querySelectorAll('.gitlab-deploy-run')) {
      if (!runButtons.includes(button)) button.classList.remove("gitlab-deploy-run");
    }
    for (const button of runButtons) button.classList.add("gitlab-deploy-run");
    document.documentElement.classList.toggle("gitlab-deploy-focus", runButtons.length > 0);
  }

  update();
  let scheduled = false;
  new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      update();
    });
  }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  window.addEventListener("popstate", update);
})();
