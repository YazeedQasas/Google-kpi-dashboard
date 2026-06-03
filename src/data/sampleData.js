export const kpiData = {
  revenue: { value: 124500, change: +12.4, unit: "$", label: "Monthly Revenue" },
  customers: { value: 1340, change: +8.2, unit: "", label: "Total Customers" },
  expenses: { value: 48200, change: -3.1, unit: "$", label: "Monthly Expenses" },
  runway: { value: 14, change: -1, unit: "mo", label: "Runway" },
};

export const chartData = [
  { month: "Jan", revenue: 72000, expenses: 41000 },
  { month: "Feb", revenue: 85000, expenses: 43000 },
  { month: "Mar", revenue: 91000, expenses: 44500 },
  { month: "Apr", revenue: 99000, expenses: 46000 },
  { month: "May", revenue: 113000, expenses: 47000 },
  { month: "Jun", revenue: 124500, expenses: 48200 },
];

export const recentMetrics = [
  { id: 1, date: "2026-06-01", metric: "MRR", value: "$124,500", category: "Revenue", change: "+12.4%" },
  { id: 2, date: "2026-06-01", metric: "New Customers", value: "102", category: "Growth", change: "+9.7%" },
  { id: 3, date: "2026-06-01", metric: "Churn Rate", value: "1.8%", category: "Retention", change: "-0.3%" },
  { id: 4, date: "2026-05-01", metric: "CAC", value: "$210", category: "Marketing", change: "-5.4%" },
  { id: 5, date: "2026-05-01", metric: "LTV", value: "$1,890", category: "Revenue", change: "+3.2%" },
  { id: 6, date: "2026-05-01", metric: "Burn Rate", value: "$48,200", category: "Expenses", change: "-3.1%" },
];
