export default function Header() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-brand">
          <span className="header-logo">⚡</span>
          <span className="header-title">StartupOS</span>
        </div>
        <div className="header-meta">
          <span className="header-date">{today}</span>
          <div className="header-avatar">AB</div>
        </div>
      </div>
    </header>
  );
}
