"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import { profile } from "@/data/content";

export default function Contact() {
  // status can be: "idle", "sending", "sent", "error"
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();

      if (!res.ok) throw new Error(result.error || "Something went wrong.");

      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message);
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container contact-grid">
        <div>
          <Reveal>
            <h2 className="section-title">Let's work together</h2>
            <p className="body">
              Tell me about your project. I usually reply within a day.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="contact-info">
              <div>
                <dt>Email</dt>
                <dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd><a href={`tel:${profile.phoneLink}`}>{profile.phone}</a></dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{profile.location}</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form className="form" onSubmit={handleSubmit}>
            <label>
              Your name
              <input name="name" type="text" required autoComplete="name" />
            </label>
            <label>
              Email address
              <input name="email" type="email" required autoComplete="email" />
            </label>
            <label>
              Message
              <textarea name="message" rows={5} required />
            </label>

            {/* Hidden trap field: real people leave it empty, spam bots fill it in */}
            <input name="website" type="text" tabIndex={-1} autoComplete="off" className="trap" aria-hidden="true" />

            <button className="btn" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Send message"}
            </button>

            <p className="form-status" role="status" aria-live="polite">
              {status === "sent" && "Message sent. Thank you, I'll be in touch soon."}
              {status === "error" && `${errorMsg} You can also email ${profile.email}.`}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
