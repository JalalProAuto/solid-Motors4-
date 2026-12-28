/**
 * Solid Motors 3 — AI Inventory Chatbot Widget
 *
 * Calls the Cloudflare Worker /api/chat endpoint so the Gemini API key stays
 * strictly on the server (env.GEMINI_API_KEY). Formats replies with clickable
 * vehicle links and renders horizontal photo cards below the message.
 */

(function () {
  "use strict";

  const CHAT_ENDPOINT = "/api/chat";
  const ADVISOR_AVATAR_URL =
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=160&q=80";
  const chatHistory = [];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildInventoryContext() {
    if (typeof INVENTORY_DATA === "undefined" || !Array.isArray(INVENTORY_DATA)) {
      return "No inventory data is currently loaded.";
    }
    return INVENTORY_DATA.map(
      (v) =>
        `- ${v.year} ${v.make} ${v.model} (${v.trim}) | Price: $${v.price.toLocaleString()} | Mileage: ${v.mileage.toLocaleString()} mi | Engine: ${v.engine} | Drivetrain: ${v.drivetrain} | Transmission: ${v.transmission} | Color: ${v.exteriorColor} | Badge: ${v.badge || "None"} | Details URL: vehicle-details.html?id=${v.id}`
    ).join("\n");
  }

  function buildSystemInstruction() {
    return `You are Sofia, a friendly, human-like automotive sales advisor at Solid Motors 3, a trusted pre-owned car dealership located at 29 Success Ave, Tampa, FL 33803, proudly serving Tampa, Plant City, and Dover, FL (Call, Text, or WhatsApp: 484-655-4000, Hours: Mon-Sat 9:00 AM - 7:00 PM).
Payment policy: We accept Cash and Outside Financing (customers can bring their own bank or credit union pre-approval).

RESPONSE STYLE (IMPORTANT):
- Keep responses brief, warm, and easy to scan (2-4 short sentences max, or short bullet points).
- When listing vehicles, write each one on its own bullet line like:
  - 2022 BMW M340i xDrive, $46,900
- Do NOT write long paragraphs of specs unless the customer asks for full details—photo cards with prices, mileage, and links will automatically appear right below your message.
- If asked about SUVs, list our SUVs (Porsche Macan S, Audi Q7 55 TFSI, Lexus RX 350).
- Use ONLY the live inventory below.

LIVE INVENTORY:
${buildInventoryContext()}`;
  }

  function findMentionedVehicles(replyText) {
    if (typeof INVENTORY_DATA === "undefined" || !Array.isArray(INVENTORY_DATA)) {
      return [];
    }
    const lower = replyText.toLowerCase();
    return INVENTORY_DATA.filter((v) => {
      const modelLower = v.model.toLowerCase();
      const shortModel = modelLower.split(" ")[0];
      return (
        lower.includes(modelLower) ||
        (shortModel.length >= 3 && lower.includes(shortModel)) ||
        lower.includes(v.id.toLowerCase())
      );
    });
  }

  function formatBotHtml(rawText, matchedVehicles) {
    let safe = escapeHtml(rawText);

    // Convert **bold** to <strong>
    safe = safe.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

    // Link mentioned vehicles directly to their details page
    matchedVehicles.forEach((v) => {
      const fullName = `${v.year} ${v.make} ${v.model}`;
      const escapedName = fullName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(`(${escapedName})`, "gi");
      safe = safe.replace(
        regex,
        `<a href="vehicle-details.html?id=${encodeURIComponent(v.id)}">$1</a>`
      );
    });

    // Convert bullet lines (- or *) into clean <ul><li> items
    const lines = safe.split(/\r?\n/);
    let html = "";
    let inList = false;

    lines.forEach((line) => {
      const trimmed = line.trim();
      if (/^[-*•]\s+/.test(trimmed)) {
        if (!inList) {
          html += "<ul>";
          inList = true;
        }
        html += `<li>${trimmed.replace(/^[-*•]\s+/, "")}</li>`;
      } else {
        if (inList) {
          html += "</ul>";
          inList = false;
        }
        if (trimmed) {
          html += `<p style="margin-bottom: 0.35rem;">${trimmed}</p>`;
        }
      }
    });
    if (inList) html += "</ul>";

    return html || safe;
  }

  function createVehicleStrip(vehicles) {
    const strip = document.createElement("div");
    strip.className = "chat-vehicle-strip";

    vehicles.forEach((v) => {
      const card = document.createElement("a");
      card.className = "chat-vehicle-card";
      card.href = `vehicle-details.html?id=${encodeURIComponent(v.id)}`;
      const imgUrl = (v.images && v.images[0]) || "";
      card.innerHTML = `
        <img src="${imgUrl}" alt="${escapeHtml(`${v.year} ${v.make} ${v.model}`)}" loading="lazy" />
        <div class="chat-vehicle-card-body">
          <div class="chat-vehicle-card-title">${escapeHtml(`${v.year} ${v.make} ${v.model}`)}</div>
          <div class="chat-vehicle-card-price">$${v.price.toLocaleString()}</div>
          <div class="chat-vehicle-card-miles">${v.mileage.toLocaleString()} mi</div>
        </div>
      `;
      strip.appendChild(card);
    });

    return strip;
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

      <section class="chatbot-window" id="chatbotWindow" aria-label="Solid Motors 3 Advisor Chat">
        <header class="chatbot-header">
          <div class="chatbot-header-info">
            <span class="chatbot-avatar">
              <img
                src="${ADVISOR_AVATAR_URL}"
                alt="Sofia - Solid Motors 3 Advisor"
                onerror="this.parentElement.innerHTML='<i class=\\'fa-solid fa-user-tie\\'></i>';"
              />
            </span>
            <div>
              <h3>Sofia &bull; Solid Motors 3</h3>
              <div class="chatbot-status"><i class="fa-solid fa-circle" style="font-size: 0.45rem;"></i> Online &bull; Sales Advisor</div>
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
            Hi! I'm Sofia with <strong>Solid Motors 3</strong>. Ask me about our sedans, SUVs, pricing, or Cash / Outside Financing!
          </div>
        </div>

        <div class="chat-suggestions" id="chatSuggestions">
          <button type="button" class="chat-chip" data-q="Do you have any SUVs?">Do you have any SUVs?</button>
          <button type="button" class="chat-chip" data-q="What sedans do you have?">What sedans do you have?</button>
          <button type="button" class="chat-chip" data-q="Do you accept cash or outside financing?">Cash / Outside Financing?</button>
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

      if (sender === "bot" && !extraClass) {
        const matched = findMentionedVehicles(text);
        div.innerHTML = formatBotHtml(text, matched);
        messagesEl.appendChild(div);

        if (matched.length > 0) {
          messagesEl.appendChild(createVehicleStrip(matched));
        }
      } else {
        div.textContent = text;
        messagesEl.appendChild(div);
      }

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
          `Our advisor is temporarily unavailable (${err.message}). Please call or text us at 484-655-4000!`,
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
