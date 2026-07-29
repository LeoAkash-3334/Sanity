const API_KEY = "AQ.Ab8RN6JZZNEF5rrqTOki-0sytV1gxBqBcWIo2NZz0kOQM9zAkQ";
const API_URL = `const API_URL = `https:generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

const chatBox = document.getElementById("chatBox");
const input = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const newChat = document.getElementById("newChat");

const SYSTEM_PROMPT = `You are Sanity AI, a compassionate mental health assistant.
Listen with empathy.
Never diagnose or prescribe.
Encourage professional help when needed.
If someone mentions self-harm or immediate danger, advise contacting local emergency services immediately.
Keep replies supportive and concise.`;

let history = [];

// Always start a fresh chat on page load
initializeChat();

sendBtn.addEventListener("click", sendMessage);

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

newChat.addEventListener("click", initializeChat);

function initializeChat() {
    history = [];

    chatBox.innerHTML = `
        <div class="message bot">
            <div class="avatar">🤖</div>
            <div class="bubble">
                Hello 👋<br><br>
                I'm <strong>Sanity AI</strong>.<br>
                How are you feeling today?
            </div>
        </div>
    `;
}

async function sendMessage() {
    const text = input.value.trim();

    if (!text) return;

    addMessage(text, "user");
    history.push({
        role: "user",
        text
    });

    input.value = "";
    showTyping();

    try {

        const contents = [
            {
                role: "user",
                parts: [{ text: SYSTEM_PROMPT }]
            }
        ];

        history.forEach(msg => {
            contents.push({
                role: msg.role === "bot" ? "model" : "user",
                parts: [{ text: msg.text }]
            });
        });

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contents
            })
        });

        const data = await response.json();

        removeTyping();

        if (!response.ok) {
            console.error(data);
            addMessage(data.error?.message || "Gemini API Error", "bot");
            return;
        }

        const reply =
            data.candidates?.[0]?.content?.parts?.[0]?.text ||
            "Sorry, I couldn't generate a response.";

        addMessage(reply, "bot");

        history.push({
            role: "bot",
            text: reply
        });

    } catch (err) {

        removeTyping();

        console.error(err);

        addMessage("Connection error. Please try again.", "bot");
    }
}

function addMessage(text, type) {

    const div = document.createElement("div");

    div.className = `message ${type}`;

    div.innerHTML = `
        <div class="avatar">${type === "user" ? "🙂" : "🤖"}</div>
        <div class="bubble">${formatMessage(text)}</div>
    `;

    chatBox.appendChild(div);

    chatBox.scrollTop = chatBox.scrollHeight;
}

function showTyping() {

    const div = document.createElement("div");

    div.className = "message bot";

    div.id = "typing";

    div.innerHTML = `
        <div class="avatar">🤖</div>
        <div class="bubble">
            <div class="typing">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;

    chatBox.appendChild(div);

    chatBox.scrollTop = chatBox.scrollHeight;
}

function removeTyping() {
    document.getElementById("typing")?.remove();
}

function formatMessage(text) {
    return text
        .replace(/\n/g, "<br>")
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.*?)\*/g, "<em>$1</em>")
        .replace(/`(.*?)`/g, "<code>$1</code>");
}
