import { useState } from "react";
import { Send } from "lucide-react";
import { FORM_KEY } from "../config";

// email: where messages go when there is no FORM_KEY yet
function ContactForm({ email }) {
  const [status, setStatus] = useState("idle"); // idle, sending, sent or failed

  async function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page
    const form = event.target;
    const data = Object.fromEntries(new FormData(form));

    if (!FORM_KEY) {
      const subject = encodeURIComponent(`Message from ${data.name}`);
      const body = encodeURIComponent(`${data.message}\n\n${data.name}\n${data.email}`);
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          access_key: FORM_KEY,
          from_name: "Dina Portfolio", // the sender name you see in your inbox
          subject: `New message from ${data.name}`,
        }),
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);

      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed"); // the message stays in the form, so nothing is lost
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Your name
        <input name="name" autoComplete="name" required maxLength={100} />
      </label>

      <label>
        Your email
        <input name="email" type="email" autoComplete="email" required maxLength={200} />
      </label>

      <label className="contact-message">
        Message
        <textarea name="message" rows={5} required maxLength={5000} />
      </label>

      {/* People can't see this box, but spam bots tick it */}
      <input type="checkbox" name="botcheck" className="contact-trap" tabIndex={-1} aria-hidden="true" />

      <button className="primary-button" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : FORM_KEY ? "Send message" : "Write in email app"}
        <Send size={16} />
      </button>

      <p role="status">
        {status === "sent" && "Thanks! Your message was sent."}
        {status === "failed" && "That didn't send. Please try again, or email me below."}
      </p>
    </form>
  );
}

export default ContactForm;
