import { ratingScale } from "../../data/survey";
import "./QuestionField.css";

/**
 * Renders a single survey question based on its type.
 * value: current answer (string | string[] | {item: number})
 * onChange: (id, nextValue) => void
 */
export default function QuestionField({ question, value, onChange }) {
  const { id, q, type, options, items, note, required } = question;

  return (
    <fieldset className="qf">
      <legend className="qf__q">
        {q}
        {required && <span className="qf__req">*</span>}
        {note && <span className="qf__note">{note}</span>}
      </legend>

      {type === "text" && (
        <input
          className="qf__input"
          type="text"
          value={value || ""}
          placeholder={question.placeholder}
          onChange={(e) => onChange(id, e.target.value)}
        />
      )}

      {type === "textarea" && (
        <textarea
          className="qf__input qf__textarea"
          rows="3"
          value={value || ""}
          placeholder={question.placeholder}
          onChange={(e) => onChange(id, e.target.value)}
        />
      )}

      {type === "single" && (
        <div className="qf__chips">
          {options.map((opt) => (
            <button
              type="button"
              key={opt}
              className={`qf__chip ${value === opt ? "is-on" : ""}`}
              onClick={() => onChange(id, value === opt ? "" : opt)}
              aria-pressed={value === opt}
            >
              {opt}
            </button>
          ))}
        </div>
      )}

      {type === "multi" && (
        <MultiChips
          id={id}
          options={options}
          value={value}
          max={question.max}
          onChange={onChange}
        />
      )}

      {type === "rating" && (
        <div className="qf__ratings">
          <div className="qf__rating-scalehint" aria-hidden="true">
            <span>{question.lowLabel}</span>
            <span>{question.highLabel}</span>
          </div>
          {items.map((item) => {
            const current = (value && value[item]) || 0;
            return (
              <div className="qf__rating" key={item}>
                <span className="qf__rating-label">{item}</span>
                <div className="qf__rating-dots" role="radiogroup" aria-label={item}>
                  {ratingScale.map((n) => (
                    <button
                      type="button"
                      key={n}
                      className={`qf__dot ${current === n ? "is-on" : ""}`}
                      onClick={() =>
                        onChange(id, { ...(value || {}), [item]: n })
                      }
                      aria-label={`${n}`}
                      aria-pressed={current === n}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </fieldset>
  );
}

function MultiChips({ id, options, value = [], max, onChange }) {
  const selected = Array.isArray(value) ? value : [];
  const atLimit = max && selected.length >= max;

  const toggle = (opt) => {
    if (selected.includes(opt)) {
      onChange(id, selected.filter((o) => o !== opt));
    } else if (!atLimit) {
      onChange(id, [...selected, opt]);
    }
  };

  return (
    <div className="qf__chips">
      {options.map((opt) => {
        const on = selected.includes(opt);
        return (
          <button
            type="button"
            key={opt}
            className={`qf__chip ${on ? "is-on" : ""} ${
              !on && atLimit ? "is-disabled" : ""
            }`}
            onClick={() => toggle(opt)}
            aria-pressed={on}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}
