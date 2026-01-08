// DOM Elements
const chatMessages = document.getElementById("chatMessages");
const messageInput = document.getElementById("messageInput");
const chatForm = document.getElementById("chatForm");
const sendBtn = document.getElementById("sendBtn");
const sendText = document.getElementById("sendText");
const sendLoader = document.getElementById("sendLoader");
const statusEl = document.getElementById("status");

// Fungsi untuk scroll ke bawah otomatis
function scrollToBottom() {
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Fungsi untuk tambah message ke chat
function addMessage(text, isUser) {
  const messageDiv = document.createElement("div");
  messageDiv.classList.add("message");

  if (isUser) {
    messageDiv.classList.add("user-message");
  } else {
    messageDiv.classList.add("bot-message");
  }

  const p = document.createElement("p");
  p.textContent = text;

  messageDiv.appendChild(p);
  chatMessages.appendChild(messageDiv);

  scrollToBottom();
}

// Fungsi untuk kirim message
async function sendMessage(e) {
  e.preventDefault();

  const message = messageInput.value.trim();

  if (message.length === 0) return;

  // Tampilin user message
  addMessage(message, true);
  messageInput.value = "";

  // Update status
  statusEl.textContent = "Typing...";
  sendBtn.disabled = true;
  sendText.style.display = "none";
  sendLoader.style.display = "inline-block";

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    const data = await response.json();

    if (response.ok) {
      addMessage(data.response, false);
      statusEl.textContent = "Ready";
    } else {
      addMessage(
        "❌ " + (data.details || "Terjadi kesalahan saat memproses pesan."),
        false
      );
      statusEl.textContent = "Error";
    }
  } catch (error) {
    addMessage(
      "❌ Gagal terhubung ke server. Pastikan server sedang berjalan.",
      false
    );
    statusEl.textContent = "Connection Error";
    console.error("Error:", error);
  } finally {
    sendBtn.disabled = false;
    sendText.style.display = "inline";
    sendLoader.style.display = "none";
  }
}

// Event listener
chatForm.addEventListener("submit", sendMessage);

// Fokus ke input saat halaman dimuat
messageInput.focus();

// Keyboard shortcut (Ctrl+Enter atau Shift+Enter untuk send)
messageInput.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.shiftKey) && e.key === "Enter") {
    sendMessage(e);
  }
});
