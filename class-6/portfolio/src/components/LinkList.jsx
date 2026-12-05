import LinkButton from "./LinkButton.jsx";
import "./LinkList.css";

// Converts the shared link data into a semantic list of link buttons.
function renderLink(link) {
  return (
    <li key={link.label}>
      <LinkButton link={link} />
    </li>
  );
}

// Displays all of the profile's links in a consistent vertical list.
export default function LinkList({ links }) {
  return (
    <nav aria-label="Profile links">
      <ul className="links">{links.map(renderLink)}</ul>
    </nav>
  );
}
