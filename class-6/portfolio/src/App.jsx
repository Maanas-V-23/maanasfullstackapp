import { useTheme } from "./hooks/useTheme.js";
import { profile } from "./data/profile.js";
import { links } from "./data/links.js";
import LinkList from "./components/LinkList.jsx";
import Profile from "./components/Profile.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";

// Assembles the profile page, theme control, and link list.
export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <main className="page-shell">
      <div className="page">
        <div className="top-bar">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>

        <article className="card">
          <Profile profile={profile} />
          <LinkList links={links} />
        </article>
      </div>
    </main>
  );
}
