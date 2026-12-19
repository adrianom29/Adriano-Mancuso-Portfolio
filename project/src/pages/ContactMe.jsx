import { useState } from "react";
import Reveal from "../components/Reveal.jsx";
import Card from "../components/Card.jsx";
import {
  MailIcon,
  PhoneIcon,
  LinkedInIcon,
  GitHubIcon,
  FileIcon,
  ArrowIcon,
  CopyIcon,
  CheckIcon,
} from "../components/Icons.jsx";

const contacts = [
  {
    name: "Email",
    icon: MailIcon,
    text: "adriano.mancuso2906@gmail.com",
    link: "mailto:adriano.mancuso2906@gmail.com",
    copy: true,
  },
  {
    name: "Phone",
    icon: PhoneIcon,
    text: "(647)-615-4425",
    link: "tel:+16476154425",
    copy: true,
  },
  {
    name: "LinkedIn",
    icon: LinkedInIcon,
    text: "Adriano Mancuso",
    link: "https://www.linkedin.com/in/adriano-mancuso-934156327/",
    external: true,
  },
  {
    name: "GitHub",
    icon: GitHubIcon,
    text: "adrianom29",
    link: "https://github.com/adrianom29",
    external: true,
  },
  {
    name: "Resume",
    icon: FileIcon,
    text: "Link to Resume",
    link: "https://docs.google.com/document/d/1CsCU_q_aSyDNgRjfYsdRR8ujCtYHWNTwkmiJl0lzMmA/edit?tab=t.0",
    external: true,
  },
];

function CopyButton({ value }) {
  const [done, setDone] = useState(false);
  const onClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
      setTimeout(() => setDone(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  };
  return (
    <button
      type="button"
      className="copy-btn"
      onClick={onClick}
      aria-label={`Copy ${value}`}
      title="Copy"
    >
      {done ? <CheckIcon /> : <CopyIcon />}
    </button>
  );
}

function ContactMe() {
  return (
    <div className="contact-page">
      <Reveal className="contact-head">
        <h1 className="hero-title">
          Contact <span className="accent-text">Me</span>
        </h1>
      </Reveal>

      <div className="grid contact-grid">
        {contacts.map((c, i) => {
          const Icon = c.icon;
          return (
            <Reveal key={c.name} delay={i * 70}>
              <Card className="contact-card">
                <a
                  className="contact-link"
                  href={c.link}
                  {...(c.external
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                  aria-label={`${c.name}: ${c.text}`}
                >
                  <span className="contact-icon">
                    <Icon />
                  </span>
                  <span className="contact-body">
                    <span className="contact-name mono">{c.name}:</span>
                    <span className="contact-text">{c.text}</span>
                  </span>
                  {c.external && <ArrowIcon className="contact-arrow" />}
                </a>
                {c.copy && <CopyButton value={c.text} />}
              </Card>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}

export default ContactMe;
