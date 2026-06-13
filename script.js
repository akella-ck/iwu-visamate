const landingPage = document.getElementById("landing-page");
const chatPage = document.getElementById("chat-page");

const startChatBtn = document.getElementById("start-chat-btn");
const newChatBtn = document.getElementById("new-chat-btn");

const chatContainer = document.getElementById("chat-container");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const suggestions = document.querySelector(".suggestions");
const suggestionButtons = document.querySelectorAll(".suggestions button");

startChatBtn.addEventListener("click", () => {
    landingPage.classList.add("hidden");
    chatPage.classList.remove("hidden");

    removeTypingIndicator();

    userInput.focus();
});

sendBtn.addEventListener("click", sendMessage);
newChatBtn.addEventListener("click", startNewChat);

userInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        sendMessage();
    }
});

suggestionButtons.forEach((button) => {
    button.addEventListener("click", () => {
        userInput.value = button.textContent;
        sendMessage();
    });
});

function sendMessage() {
    const message = userInput.value.trim();

    if (message === "") return;

    addMessage(message, "user");
    userInput.value = "";

    suggestions.style.display = "none";

    showTypingIndicator();

setTimeout(() => {
    removeTypingIndicator();
    addMessage(getMockReply(message), "bot");
}, 700);
}

function addMessage(text, sender) {
    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message");

    if (sender === "user") {
        messageDiv.classList.add("user-message");

        messageDiv.innerHTML = `
            <div class="bubble user-bubble">${text}</div>
        `;
    } else {
        messageDiv.classList.add("bot-message");

        messageDiv.innerHTML = `
            <div class="avatar">V</div>
            <div>
            <div class="bubble">${formatBotReply(text)}</div>
            ${getSourceCards(text)}</div>
        `;
    }

    chatContainer.appendChild(messageDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function startNewChat() {
    removeTypingIndicator();
    chatContainer.innerHTML = `
        <div class="message bot-message">
            <div class="avatar">V</div>
            <div class="bubble">
                Hi, I’m VisaMate 👋 What would you like help with today?
            </div>
        </div>
    `;

    suggestions.style.display = "flex";
    userInput.value = "";
    userInput.focus();
}

showTypingIndicator();

fetch("http://localhost:3000/chat", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        message: message
    })
})
.then(response => response.json())
.then(data => {
    removeTypingIndicator();
    addMessage(data.reply, "bot");
})
.catch(error => {
    removeTypingIndicator();

    addMessage(
        "Sorry, I couldn't reach the server.",
        "bot"
    );

    console.error(error);
});

function removeTypingIndicator() {
    const typingIndicators = document.querySelectorAll("#typing-indicator");

    typingIndicators.forEach((indicator) => {
        indicator.remove();
    });
}

function getMockReply(message) {
    const lower = message.toLowerCase();

    if (lower.includes("cpt")) {
        return "CPT stands for Curricular Practical Training. It allows eligible F-1 students to work in a role directly related to their academic program. Always confirm eligibility with IWU's DSO before applying.";
    }

    if (lower.includes("opt")) {
        return "OPT stands for Optional Practical Training. It allows F-1 students to work in their field of study, usually after completing their degree. You should check timelines and requirements with IWU's DSO.";
    }

    if (lower.includes("sevis")) {
        return "SEVIS is the Student and Exchange Visitor Information System. F-1 students usually need to pay the SEVIS I-901 fee before their visa interview.";
    }

    if (lower.includes("i-20") || lower.includes("i20")) {
        return "The I-20 is an important document issued by your school. You need it for your F-1 visa interview, entering the U.S., and maintaining student status.";
    }

    if (lower.includes("visa")) {
        return "For an F-1 visa, students usually need an I-20, SEVIS fee receipt, DS-160 confirmation, passport, visa appointment confirmation, financial documents, and admission documents.";
    }

    if (lower.includes("cpt") && lower.includes("opt")) {
        return `
### CPT vs OPT

CPT is used while you are still studying and is usually connected to your curriculum, such as an internship or practicum.

OPT is usually used before or after graduation to gain work experience in your field of study.

• CPT must be approved by your DSO before work begins.
• OPT requires USCIS approval and an EAD card.
• Do not begin work until you have proper authorization.

Official Resources:
USCIS | Study in the States
        `;
    }

    if (lower.includes("off-campus") || lower.includes("authorization") || lower.includes("40 hours")) {
        return `
### Work Authorization Reminder

Generally, F-1 students should not work off-campus unless they have proper authorization such as CPT or OPT.

Important:
• Do not begin work until you have proper authorization.
• Always confirm with your DSO before accepting employment.
• Unauthorized work can put your F-1 status at risk.

Official Resources:
USCIS | Study in the States
        `;
    }

     if (lower.includes("f-1") || lower.includes("visa") || lower.includes("documents")) {
        return `
### F-1 Visa Document Checklist

Common documents may include:

• Valid passport
• Form I-20
• SEVIS I-901 fee receipt
• DS-160 confirmation page
• Visa appointment confirmation
• Financial documents
• Admission letter

Always verify requirements with official sources and your school.

Official Resources:
Travel.State.Gov | Study in the States
        `;
    }

    return "I can help with F-1 visa basics, CPT, OPT, I-20, SEVIS, travel questions, and visa interview preparation. Try asking: What documents do I need for F-1 visa?";
}

function showTypingIndicator() {
    removeTypingIndicator();
    const typingDiv = document.createElement("div");
    typingDiv.classList.add("message", "bot-message");
    typingDiv.id = "typing-indicator";

    typingDiv.innerHTML = `
        <div class="avatar">V</div>
        <div class="bubble typing-bubble">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;

    chatContainer.appendChild(typingDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function formatBotReply(text) {
    return text
        .trim()
        .replace(/^### (.*$)/gim, "<h3>$1</h3>")
        .replace(/^## (.*$)/gim, "<h2>$1</h2>")
        .replace(/^# (.*$)/gim, "<h1>$1</h1>")
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        .replace(/^\s*[-•]\s+(.*)$/gim, "• $1")
        .replace(/\n{3,}/g, "\n\n")
        .replace(/\n/g, "<br>");
}

function getSourceCards() {
    return `
        <div class="source-cards">
            <a href="https://www.uscis.gov" target="_blank">USCIS</a>
            <a href="https://www.ice.gov" target="_blank">ICE</a>
            <a href="https://studyinthestates.dhs.gov" target="_blank">Study in the States</a>
            <a href="https://travel.state.gov" target="_blank">Travel.State.Gov</a>
            <a href="https://www.dol.gov" target="_blank">DOL</a>
        </div>
    `;
}