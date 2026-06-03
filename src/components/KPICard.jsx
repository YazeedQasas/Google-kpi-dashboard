function formatValue(value, unit) {
  if (unit === "$") {
    return "$" + value.toLocaleString();
  }
  return value.toLocaleString() + (unit ? " " + unit : "");
}

export default function KPICard({ label, value, unit, change, icon, color }) {
  const isPositive = change > 0;
  const isNeutral = change === 0;

  const changeClass = isNeutral
    ? "change neutral"
    : isPositive
    ? "change positive"
    : "change negative";

  const arrow = isNeutral ? "—" : isPositive ? "↑" : "↓";

  return (
    <div className="kpi-card" style={{ "--card-color": color }}>
      <div className="kpi-card-top">
        <span className="kpi-icon">{icon}</span>
        <span className={changeClass}>
          {arrow} {Math.abs(change)}%
        </span>
      </div>
      <div className="kpi-value">{formatValue(value, unit)}</div>
      <div className="kpi-label">{label}</div>
    </div>
  );
}
