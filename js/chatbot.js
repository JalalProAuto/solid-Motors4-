/**
 * Solid Motors — AI Inventory Chatbot Widget
 *
 * Calls the Cloudflare Pages Function at /api/chat
 * so the Gemini API key stays strictly on the server (context.env.GEMINI_API_KEY)
 * and is never exposed or entered in the browser.
 */

(function () {
  "use strict";

  const CHAT_ENDPOINT = "/api/chat";
  const chatHistory = [];

  function buildInventoryContext() {
    if (typeof INVENTORY_DATA === "undefined" || !Array.isArray(INVENTORY_DATA)) {
      return "No inventory data is currently loaded.";
    }
    return INVENTORY_DATA.map(
      (v) =>
        `- ${v.year} ${v.make} ${v.model} (${v.trim}) | Price: $${v.price.toLocaleString()} | Mileage: ${v.mileage.toLocaleString()} mi | Engine: ${v.engine} | Drivetrain: ${v.drivetrain} | Transmission: ${v.transmission} | Color: ${v.exteriorColor} | Badge: ${v.badge || "None"} | Details page: vehicle-details.html?id=${v.id}`
    ).join("\n");
  }

  function buildSystemInstruction() {
    return `You are the friendly, knowledgeable AI sales assistant for Solid Motors 3, a trusted pre-owned car dealership located at 29 Success Ave, Tampa, FL 33803, proudly serving Tampa, Plant City, and Dover, FL (Call, Text, or WhatsApp: 484-655-4000, Hours: Mon-Sat 9:00 AM - 7:00 PM).
Payment policy: We accept Cash and Outside Financing (customers can bring their own bank or credit union pre-approval).
Answer customer questions concisely, accurately, and politely using ONLY the live inventory below.
If asked about SUVs, note which vehicles are SUVs (such as the Porsche Macan S, Audi Q7 55 TFSI, and Lexus RX 350).
When recommending a vehicle, include its year, make, model, price, and mileage, and invite them to call, text, or WhatsApp 484-655-4000 or visit 29 Success Ave, Tampa, FL 33803 for a test drive.

LIVE INVENTORY:
${buildInventoryContext()}`;
  }

  async function askGemini(userMessage) {
    chatHistory.push({ role: "user", parts: [{ text: userMessage }] });

    const response = await fetch(CHAT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: buildSystemInstruction() }]
        },
        contents: chatHistory
      })
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      chatHistory.pop();
      throw new Error(data?.error || `HTTP ${response.status}`);
    }

    const reply =
      data?.reply ||
      "I'm sorry, I couldn't generate a response right now. Please call or text us at 484-655-4000!";

    chatHistory.push({ role: "model", parts: [{ text: reply }] });
    return reply;
  }

  function createWidget() {
    const wrapper = document.createElement("div");
    wrapper.id = "solidMotorsChatbot";
    wrapper.innerHTML = `
      <button
        type="button"
        class="chatbot-fab"
        id="chatbotToggle"
        aria-label="Ask me anything, I'm here"
        aria-expanded="false"
      >
        <i class="fa-solid fa-comments"></i>
        <span>Ask me anything, I'm here</span>
      </button>

      <section class="chatbot-window" id="chatbotWindow" aria-label="Solid Motors AI Chat">
        <header class="chatbot-header">
          <div class="chatbot-header-info">
            <span class="chatbot-avatar"><i class="fa-solid fa-robot"></i></span>
            <div>
              <h3>Solid Motors 3 AI</h3>
              <div class="chatbot-status"><i class="fa-solid fa-circle" style="font-size: 0.45rem;"></i> Online &bull; Inventory Assistant</div>
            </div>
          </div>
          <div class="chatbot-header-actions">
            <button type="button" class="chatbot-icon-btn" id="chatbotClose" title="Close Chat" aria-label="Close Chat">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
        </header>

        <div class="chatbot-messages" id="chatbotMessages">
          <div class="chat-msg bot">
            Hi! Welcome to <strong>Solid Motors 3</strong> (Tampa, Plant City &amp; Dover, FL). Ask me about our inventory, SUVs, Cash / Outside Financing, or call/text <strong>484-655-4000</strong>!
          </div>
        </div>

        <div class="chat-suggestions" id="chatSuggestions">
          <button type="button" class="chat-chip" data-q="Do you have any SUVs?">Do you have any SUVs?</button>
          <button type="button" class="chat-chip" data-q="Do you accept cash or outside financing?">Cash / Outside Financing?</button>
          <button type="button" class="chat-chip" data-q="What is your most affordable car?">Most affordable car?</button>
        </div>

        <form class="chatbot-form" id="chatbotForm">
          <input
            type="text"
            id="chatbotInput"
            placeholder="Ask about our cars..."
            autocomplete="off"
            required
          />
          <button type="submit" id="chatbotSendBtn" aria-label="Send message">
            <i class="fa-solid fa-paper-plane"></i>
          </button>
        </form>
      </section>
    `;

    document.body.appendChild(wrapper);

    const toggleBtn = document.getElementById("chatbotToggle");
    const closeBtn = document.getElementById("chatbotClose");
    const win = document.getElementById("chatbotWindow");
    const form = document.getElementById("chatbotForm");
    const input = document.getElementById("chatbotInput");
    const sendBtn = document.getElementById("chatbotSendBtn");
    const messagesEl = document.getElementById("chatbotMessages");
    const suggestionsEl = document.getElementById("chatSuggestions");

    function syncMobileViewport() {
      if (!win.classList.contains("open")) return;
      if (window.innerWidth > 639 || !window.visualViewport) {
        win.style.height = "";
        win.style.top = "";
        win.style.bottom = "";
        return;
      }
      const vv = window.visualViewport;
      const margin = 8;
      const availHeight = Math.max(220, vv.height - margin * 2);
      win.style.top = `${vv.offsetTop + margin}px`;
      win.style.bottom = "auto";
      win.style.height = `${availHeight}px`;
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function setOpen(isOpen) {
      win.classList.toggle("open", isOpen);
      document.body.classList.toggle("chat-open", isOpen);
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      toggleBtn.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i><span>Close Chat</span>'
        : '<i class="fa-solid fa-comments"></i><span>Ask me anything, I\'m here</span>';
      if (isOpen) {
        syncMobileViewport();
        if (window.innerWidth > 639) {
          input.focus();
        }
      } else {
        win.style.height = "";
        win.style.top = "";
        win.style.bottom = "";
      }
    }

    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", syncMobileViewport);
      window.visualViewport.addEventListener("scroll", syncMobileViewport);
    }
    input.addEventListener("focus", () => {
      setTimeout(syncMobileViewport, 120);
    });

    function appendMessage(text, sender, extraClass = "") {
      const div = document.createElement("div");
      div.className = `chat-msg ${sender} ${extraClass}`.trim();
      div.textContent = text;
      messagesEl.appendChild(div);
      messagesEl.scrollTop = messagesEl.scrollHeight;
      return div;
    }

    async function handleSend(text) {
      const trimmed = text.trim();
      if (!trimmed) return;

      appendMessage(trimmed, "user");
      input.value = "";
      sendBtn.disabled = true;
      if (suggestionsEl) suggestionsEl.style.display = "none";

      const typingEl = appendMessage("Thinking...", "bot", "typing");

      try {
        const reply = await askGemini(trimmed);
        typingEl.remove();
        appendMessage(reply, "bot");
      } catch (err) {
        typingEl.remove();
        appendMessage(
          `Our AI assistant is temporarily unavailable (${err.message}). Please call or text us at 484-655-4000!`,
          "bot"
        );
      } finally {
        sendBtn.disabled = false;
        if (window.innerWidth > 639) {
          input.focus();
        }
      }
    }

    toggleBtn.addEventListener("click", () => {
      setOpen(!win.classList.contains("open"));
    });

    closeBtn.addEventListener("click", () => setOpen(false));

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      handleSend(input.value);
    });

    document.querySelectorAll(".chat-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        handleSend(chip.dataset.q || chip.textContent);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", createWidget);
})();
