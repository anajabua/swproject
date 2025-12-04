export default function Topbar({ title, icon }) {
  return (
    <header className="topbar">
      <h1><i className={icon}></i> {title}</h1>
    </header>
  );
}