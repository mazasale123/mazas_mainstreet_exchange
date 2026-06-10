import "./Button.css";

/**
 * Brand button. kind: "primary" | "ghost" | "teal"
 */
export default function Button({
  as = "a",
  kind = "primary",
  children,
  className = "",
  ...rest
}) {
  const Tag = as;
  return (
    <Tag className={`btn btn--${kind} ${className}`} {...rest}>
      <span className="btn__label">{children}</span>
      <span className="btn__arrow" aria-hidden="true">
        →
      </span>
    </Tag>
  );
}
