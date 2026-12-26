import profile from "@/data/profile.json";

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>
        {profile.name}, <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </p>
    </footer>
  );
}
