const form = document.getElementById("chat-form");
const input = document.getElementById("message-input");
const log = document.getElementById("chat-log");
const clearButton = document.getElementById("clear-button");
const conciseButton = document.getElementById("concise-button");
const detailedButton = document.getElementById("detailed-button");
const casualButton = document.getElementById("casual-button");

function appendMessage(role, text) {
  const div = document.createElement("div");
  div.className = `msg ${role}`;
  div.textContent = text;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

clearButton.addEventListener("click", async() => {
  await fetch("api/reset", {method: "POST"});
  log.innerHTML = "";
  input.focus();
});

conciseButton.addEventListener("click", async() =>{
  await fetch("api/reset", {method: "POST"});
  log.innerHTML = "";
  input.focus();
});

detailedButton.addEventListener("click", async() =>{
  await fetch("api/reset", {method: "POST"});
  log.innerHTML = "";
  input.focus();
});

casualButton.addEventListener("click", async() =>{
  await fetch("api/reset", {method: "POST"});
  log.innerHTML = "";
  input.focus();
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const message = input.value.trim();
  if (!message) return;

  appendMessage("user", message);
  input.value = "";
  input.disabled = true;

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      appendMessage("assistant", `Error: ${err.error || res.statusText}`);
      return;
    }

    const data = await res.json();
    appendMessage("assistant", data.reply);

    // TODO (HW1, "token-count display"): if you pick this feature,
    // read a token count from data (once the backend returns one)
    // and render it somewhere in the UI.
  } catch (e) {
    appendMessage("assistant", `Error: ${e.message}`);
  } finally {
    input.disabled = false;
    input.focus();
  }
});
