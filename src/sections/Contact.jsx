import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import ContactForm from "../components/ContactForm";

const EMAIL = "dinakaran2417@gmail.com"; 

function Contact() {
  return (
    <section className="contact" id="contact">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <p className="section-label">08 / CONTACT</p>
        <h2 className="section-title">Let's create something meaningful.</h2>

        <p className="contact-text">
          Have an idea, a project or a research question? My inbox is open.
        </p>

        <ContactForm email={EMAIL} />

        <div className="contact-actions">
          <a href={`mailto:${EMAIL}`} className="primary-button">
            <Mail size={18} /> {EMAIL}
          </a>

          <a
            href="https://linkedin.com/in/dinakaran-s-14b95b388"
            target="_blank"
            rel="noreferrer"
            className="secondary-button"
          >
            LinkedIn <ArrowUpRight size={16} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}

export default Contact;