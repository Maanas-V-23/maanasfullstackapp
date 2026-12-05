import "./LinkButton.css";

// Renders one icon link and safely configures external destinations.
export default function LinkButton({ link }) {
  const Icon = link.icon;

  return (
    <a
      className="link-button"
      href={link.href}
      target={link.external ? "_blank" : undefined}
      rel={link.external ? "noopener noreferrer" : undefined}
    >
      <Icon className="link-icon" aria-hidden="true" focusable="false" />
      <span>{link.label}</span>
    </a>
  );
}
