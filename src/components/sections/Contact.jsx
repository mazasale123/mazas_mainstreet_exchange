import { useState } from "react";
import { contact } from "../../data/site";
import { useSurvey } from "../../context/SurveyContext";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";
import "./Contact.css";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const { openSurvey } = useSurvey();

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true); // front-end only; wire to your backend / form service
  };

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <Reveal className="contact__card">
          <div className="contact__shape" aria-hidden="true" />

          <div className="contact__intro">
            <span className="eyebrow contact__eyebrow">{contact.eyebrow}</span>
            <h2 className="contact__title">{contact.title}</h2>
            <p className="contact__body">{contact.body}</p>
            <button
              type="button"
              className="contact__survey"
              onClick={openSurvey}
            >
              Take the community survey →
            </button>
          </div>

          <div className="contact__formwrap">
            {sent ? (
              <div className="contact__thanks" role="status">
                <span className="contact__check">✓</span>
                <h3>Thank you</h3>
                <p>
                  You’re on the list — we’ll keep you posted as Main Street
                  Exchange takes shape.
                </p>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                <div className="field">
                  <label htmlFor="name">Name</label>
                  <input id="name" name="name" type="text" required />
                </div>
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" required />
                </div>
                <div className="field">
                  <label htmlFor="comments">Comments</label>
                  <textarea id="comments" name="comments" rows="3" />
                </div>
                <label className="field-check">
                  <input type="checkbox" name="newsletter" defaultChecked />
                  <span>Sign me up for project updates</span>
                </label>
                <Button as="button" type="submit" kind="primary">
                  Keep me posted
                </Button>
                <p className="contact__fine">
                  Protected by reCAPTCHA. Submissions may become company
                  property.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
