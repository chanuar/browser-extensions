const status = document.querySelector(".status");
const text = document.querySelector("#status-text");

async function checkHealth() {
  try {
    const response = await fetch("https://animeav1.com/health", {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    status.classList.add("online");
    text.textContent = "La página está operativa";
  } catch {
    status.classList.add("offline");
    text.textContent = "La página no responde";
  }
}

checkHealth();
