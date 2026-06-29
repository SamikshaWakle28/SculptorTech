import { useState, useRef, useEffect } from "react";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hi 👋 I’m SculptorTech Assistant. Ask me anything about our website!",
    },
  ]);
  const [quickReplies, setQuickReplies] = useState([]);
  const chatContainerRef = useRef(null);

  const websiteData = {
    services: [
      "Web Development",
      "Mobile App Development",
      "UI/UX Design",
      "Business Analytics",
      "Cloud Solutions",
      "IT Consulting",
    ],
    team: [
      "Web Developers",
      "App Developers",
      "UI/UX Designers",
      "Business Analysts",
      "IT Consultants",
    ],
    technologies: [
      "React",
      "Node.js",
      "MongoDB",
      "SQL",
      "JavaScript",
      "Cloud",
    ],
    industries: [
      "Startups",
      "Small Businesses",
      "Enterprises",
      "Healthcare",
      "Education",
    ],
    about:
      "SculptorTech is a modern IT company building scalable, secure, and innovative digital solutions.",
    projects: [
      "Guide App – Tourist calling service using Xclusive Desk (Exotel, Twilio, Zego)",
      "Saptadhanya – E-commerce application",
      "Sculptrix – AI interviewing agent",
      "Car Rental System – Booking & management platform.",
    ],
    contact: {
      email: "sculptortechpvtltd@gmail.com",
      whatsapp: "918668584275",
    },
    clients: [
      "Dr. B.B. Chavan Military School",
      "MG Capital Maintenance",
      "SaptaDhanya Food Product",
      "Bhadra Breeding Centre",
    ],
  };

  const getBotReply = (query) => {
    query = query.toLowerCase();

    if (["hi", "hello", "hey"].some((w) => query.includes(w))) {
      setQuickReplies(["Services", "Projects", "Contact"]);
      return "Hello 👋 How can I help you today?";
    }

    if (query.includes("service")) {
      return `We offer: ${websiteData.services.join(", ")}.`;
    }

    if (query.includes("team") || query.includes("developer")) {
      return `Our team includes: ${websiteData.team.join(", ")}.`;
    }

    if (query.includes("technology") || query.includes("tech stack")) {
      return `We use: ${websiteData.technologies.join(", ")}.`;
    }

    if (query.includes("industry")) {
      return `We work with: ${websiteData.industries.join(", ")}.`;
    }

    // ✅ Updated Projects Section
    if (query.includes("project") || query.includes("work")) {
      setQuickReplies(["Email", "WhatsApp"]);

      return `Here are some of our key projects:

• ${websiteData.projects[0]}
• ${websiteData.projects[1]}
• ${websiteData.projects[2]}
• ${websiteData.projects[3]}

Would you like to know more about our services or projects? 👇`;
    }

    if (query.includes("client")) {
      return `Our clients include: ${websiteData.clients.join(", ")}.`;
    }

    if (query.includes("about") || query.includes("company")) {
      return websiteData.about;
    }

    if (query.includes("contact") || query.includes("email")) {
      setQuickReplies(["Email", "WhatsApp"]);
      return "You can reach us through the options below 👇";
    }

    if (query.includes("price") || query.includes("cost")) {
      return "Pricing depends on your project requirements. Please contact us for a custom quote.";
    }

    return "I can help with services, projects, team, technologies, and contact details. Try asking something related 😊";
  };

  const handleSend = (customInput) => {
    const text = customInput || input;
    if (!text.trim()) return;

    setMessages((prev) => [...prev, { from: "user", text }]);
    setInput("");
    setQuickReplies([]);

    const botReply = getBotReply(text);

    setMessages((prev) => [...prev, { from: "bot", text: botReply }]);
  };

  const handleQuickReply = (option) => {
    if (option === "Email") {
      window.location.href = `mailto:${websiteData.contact.email}`;
    } else if (option === "WhatsApp") {
      window.open(`https://wa.me/${websiteData.contact.whatsapp}`, "_blank");
    } else {
      handleSend(option);
    }
  };

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        style={{
          position: "fixed",
          bottom: "10px",
          right: "2px",
          width: "30px",
          height: "30px",
          borderRadius: "70%",
          background: "#3DA8BC",
          border: "none",
          cursor: "pointer",
          zIndex: 1000,
          fontSize: "22px",
        }}
      >
        🤖
      </button>

      {open && (
        <div
          style={{
            position: "fixed",
            bottom: "30px",
            right: "20px",
            width: "289px",
            background: "#111827",
            color: "#fff",
            borderRadius: "15px",
            overflow: "hidden",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "#3DA8BC",
              padding: "18px",
              fontWeight: "bold",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            SculptorTech Assistant
            <button
              onClick={() => setOpen(false)}
              style={{
                background: "transparent",
                border: "none",
                color: "#fff",
                fontSize: "20px",
                cursor: "pointer",
              }}
            >
              ✕
            </button>
          </div>

          <div
            ref={chatContainerRef}
            style={{
              padding: "10px",
              height: "200px",
              overflowY: "auto",
            }}
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  textAlign: msg.from === "user" ? "right" : "left",
                  margin: "8px 0",
                }}
              >
                {msg.text}
              </div>
            ))}

            {quickReplies.length > 0 && (
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                {quickReplies.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleQuickReply(opt)}
                    style={{
                      background: "#8f3dfc",
                      border: "none",
                      borderRadius: "8px",
                      padding: "6px 8px",
                      color: "#fff",
                      cursor: "pointer",
                      fontSize: "13px",
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div style={{ display: "flex", borderTop: "1px solid #333" }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask something..."
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              style={{
                flex: 1,
                padding: "10px",
                background: "transparent",
                border: "none",
                color: "#fff",
                outline: "none",
              }}
            />
            <button
              onClick={() => handleSend()}
              style={{
                background: "#3DA8BC",
                border: "none",
                color: "#fff",
                padding: "10px 14px",
                cursor: "pointer",
              }}
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}