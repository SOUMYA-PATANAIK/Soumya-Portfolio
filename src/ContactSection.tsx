import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Send, CheckCircle2, Globe2, Code2 } from "lucide-react";

type FormData = {
  from_name: string;
  reply_to: string;
  subject: string;
  message: string;
};

const initialForm: FormData = {
  from_name: "",
  reply_to: "",
  subject: "",
  message: "",
};

export default function ContactSection() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form,
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
      );

      setStatus("success");
      setForm(initialForm);
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
    }
  };

  return (
    <motion.section
      id="contact"
      className="contact section-wrap section-space"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65 }}
    >
      <div className="section-label">
        <span>07 / GET IN TOUCH</span>
        <div />
      </div>

      <div className="contact-heading">
        <h2>
          Let's make something
          <br />
          <span>meaningful.</span>
        </h2>
        <p>
          Have an opportunity, a project idea or just want to connect?
          I'd love to hear from you. Drop me a message.
        </p>
      </div>

      <div className="contact-layout">
        <div className="contact-info">
          <span className="eyebrow">CONTACT DETAILS</span>
          <h3>Let's start a conversation.</h3>
          <p>
            I'm open to discussing Python backend roles, internships,
            collaborations and interesting projects.
          </p>

          <a href="mailto:soumyapatanaik8@gmail.com" className="contact-detail-link">
            <span className="contact-detail-icon"><Mail size={19} /></span>
            <span>
              <small>EMAIL ME</small>
              soumyapatanaik8@gmail.com
            </span>
            <ArrowUpRight size={17} />
          </a>

          <a
            href="https://github.com/SOUMYA-PATANAIK"
            target="_blank"
            rel="noreferrer"
            className="contact-detail-link"
          >
            <span className="contact-detail-icon"><Code2 size={19} /></span>
            <span><small>GITHUB</small>SOUMYA-PATANAIK</span>
            <ArrowUpRight size={17} />
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="contact-detail-link"
          >
            <span className="contact-detail-icon"><Globe2 size={19} /></span>
            <span><small>WEBSITE</small>soumpatanaik.com</span>
            <ArrowUpRight size={17} />
          </a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form-title">
            <span className="eyebrow">SEND A MESSAGE</span>
            <span className="form-required">* REQUIRED FIELDS</span>
          </div>

          <div className="contact-fields-row">
            <label>
              Your name *
              <input
                name="from_name"
                value={form.from_name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                maxLength={100}
              />
            </label>

            <label>
              Email address *
              <input
                type="email"
                name="reply_to"
                value={form.reply_to}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                maxLength={150}
              />
            </label>
          </div>

          <label>
            Subject *
            <input
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="What would you like to discuss?"
              required
              maxLength={150}
            />
          </label>

          <label>
            Your message *
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message here..."
              rows={6}
              required
              maxLength={3000}
            />
          </label>

          <div className="contact-submit-row">
            <span className="form-note">I'll get back to you as soon as possible.</span>
            <button
              type="submit"
              className="button-primary contact-submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending..." : "Send Message"}
              <Send size={16} />
            </button>
          </div>

          {status === "success" && (
            <p className="form-feedback success">
              <CheckCircle2 size={17} /> Your message has been sent successfully!
            </p>
          )}

          {status === "error" && (
            <p className="form-feedback error">
              Message could not be sent. Please try again or email me directly.
            </p>
          )}
        </form>
      </div>
    </motion.section>
  );
}
