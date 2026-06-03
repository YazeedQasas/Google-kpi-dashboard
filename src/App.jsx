import { useState } from "react";
import Header from "./components/Header";
import KPICard from "./components/KPICard";
import ChartSection from "./components/ChartSection";
import MetricsTable from "./components/MetricsTable";
import AddMetricForm from "./components/AddMetricForm";
import { kpiData, recentMetrics } from "./data/sampleData";
import "./App.css";

const kpiCards = [
  { key: "revenue", icon: "💰", color: "#6366f1" },
  { key: "customers", icon: "👥", color: "#0ea5e9" },
  { key: "expenses", icon: "📉", color: "#f43f5e" },
  { key: "runway", icon: "🛫", color: "#10b981" },
];

export default function App() {
  const [metrics, setMetrics] = useState(recentMetrics);

  function handleAddMetric(newMetric) {
    setMetrics((prev) => [newMetric, ...prev]);
  }

  return (
    <div className="app">
      <Header />
      <main className="main">
        <div className="container">
          <div className="page-intro">
            <h1 className="page-heading">Dashboard</h1>
            <p className="page-sub">Welcome back — here's how your startup is performing.</p>
          </div>

          <div className="kpi-grid">
            {kpiCards.map(({ key, icon, color }) => (
              <KPICard
                key={key}
                icon={icon}
                color={color}
                label={kpiData[key].label}
                value={kpiData[key].value}
                unit={kpiData[key].unit}
                change={kpiData[key].change}
              />
            ))}
          </div>

          <ChartSection />

          <div className="bottom-grid">
            <MetricsTable metrics={metrics} />
            <AddMetricForm onAdd={handleAddMetric} />
          </div>
        </div>
      </main>
    </div>
  );
}
