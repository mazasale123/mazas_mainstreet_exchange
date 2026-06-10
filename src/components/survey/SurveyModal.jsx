import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { surveyMeta, surveySteps } from "../../data/survey";
import { useSurvey } from "../../context/SurveyContext";
import QuestionField from "./QuestionField";
import "./SurveyModal.css";

const totalSteps = surveySteps.length;

export default function SurveyModal() {
  const { isOpen, closeSurvey } = useSurvey();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [answers, setAnswers] = useState({});
  const [done, setDone] = useState(false);

  // lock body scroll + close on Escape while open
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && closeSurvey();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, closeSurvey]);

  // reset wizard a moment after closing
  useEffect(() => {
    if (isOpen) return;
    const t = setTimeout(() => {
      setStep(0);
      setDir(1);
      setDone(false);
    }, 350);
    return () => clearTimeout(t);
  }, [isOpen]);

  const setAnswer = (id, value) =>
    setAnswers((a) => ({ ...a, [id]: value }));

  const current = surveySteps[step];
  const isLast = step === totalSteps - 1;
  const progress = done ? 1 : (step + 1) / totalSteps;

  const next = () => {
    if (isLast) {
      // front-end only — wire `answers` to your form service / backend
      setDone(true);
    } else {
      setDir(1);
      setStep((s) => Math.min(s + 1, totalSteps - 1));
    }
  };
  const back = () => {
    setDir(-1);
    setStep((s) => Math.max(s - 1, 0));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onMouseDown={(e) => e.target === e.currentTarget && closeSurvey()}
          role="dialog"
          aria-modal="true"
          aria-label={surveyMeta.title}
        >
          <motion.div
            className="sm__dialog"
            initial={{ opacity: 0, scale: 0.92, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
          >
            <span className="sm__shape" aria-hidden="true" />

            {/* header */}
            <header className="sm__header">
              <div className="sm__brandrow">
                <span className="sm__mark">MSE</span>
                <span className="sm__kicker">Community Survey</span>
              </div>
              <button
                className="sm__close"
                onClick={closeSurvey}
                aria-label="Close survey"
              >
                <span />
                <span />
              </button>
            </header>

            {/* progress */}
            <div className="sm__progress">
              <div className="sm__progress-track">
                <motion.div
                  className="sm__progress-fill"
                  animate={{ scaleX: progress }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <span className="sm__progress-text">
                {done ? "Complete" : `Step ${step + 1} of ${totalSteps}`}
              </span>
            </div>

            {/* body */}
            <div className="sm__body">
              <AnimatePresence mode="wait" custom={dir}>
                {done ? (
                  <motion.div
                    key="done"
                    className="sm__done"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  >
                    <span className="sm__done-check">✓</span>
                    <h3>Thank you!</h3>
                    <p>
                      Your feedback helps shape Douglas Parking Center and Main
                      Street Exchange. We appreciate you taking the time.
                    </p>
                    <button className="sm__btn sm__btn--primary" onClick={closeSurvey}>
                      Close
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key={step}
                    custom={dir}
                    className="sm__step"
                    initial={{ opacity: 0, x: dir * 48 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: dir * -48 }}
                    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="sm__step-head">
                      <h2 className="sm__step-title">{current.title}</h2>
                      {step === 0 && (
                        <p className="sm__intro">{surveyMeta.intro}</p>
                      )}
                      {current.blurb && (
                        <p className="sm__blurb">{current.blurb}</p>
                      )}
                    </div>

                    {current.questions.map((question) => (
                      <QuestionField
                        key={question.id}
                        question={question}
                        value={answers[question.id]}
                        onChange={setAnswer}
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* footer nav */}
            {!done && (
              <footer className="sm__footer">
                <button
                  className="sm__btn sm__btn--ghost"
                  onClick={back}
                  disabled={step === 0}
                >
                  Back
                </button>

                <div className="sm__dots" aria-hidden="true">
                  {surveySteps.map((_, i) => (
                    <span
                      key={i}
                      className={`sm__dot ${i === step ? "is-on" : ""} ${
                        i < step ? "is-past" : ""
                      }`}
                    />
                  ))}
                </div>

                <button className="sm__btn sm__btn--primary" onClick={next}>
                  {isLast ? "Submit" : "Next"}
                </button>
              </footer>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
