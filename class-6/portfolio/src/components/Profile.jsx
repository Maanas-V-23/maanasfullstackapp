import "./Profile.css";

// Displays the profile image, name, headline, and short biography.
export default function Profile({ profile }) {
  return (
    <header className="profile">
      <img
        className="avatar"
        src={profile.image}
        alt={profile.imageAlt}
        width="120"
        height="120"
      />
      <h1>{profile.name}</h1>
      <a className="email" href={`mailto:${profile.email}`}>
        {profile.email}
      </a>
      <h2 className="role">{profile.role}</h2>
      <p className="bio">{profile.bio}</p>
    </header>
  );
}
