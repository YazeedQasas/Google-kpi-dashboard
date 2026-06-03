export default function MetricsTable({ metrics }) {
  return (
    <section className="table-section">
      <div className="section-header">
        <h2 className="section-title">Recent Metrics</h2>
        <span className="section-badge">{metrics.length} entries</span>
      </div>
      <div className="table-wrapper">
        <table className="metrics-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Metric</th>
              <th>Category</th>
              <th>Value</th>
              <th>Change</th>
            </tr>
          </thead>
          <tbody>
            {metrics.map((row) => {
              const isPositive = row.change.startsWith("+");
              const isNegative = row.change.startsWith("-");
              return (
                <tr key={row.id}>
                  <td className="td-date">{row.date}</td>
                  <td className="td-metric">{row.metric}</td>
                  <td>
                    <span className="category-badge">{row.category}</span>
                  </td>
                  <td className="td-value">{row.value}</td>
                  <td>
                    <span className={`change-pill ${isPositive ? "positive" : isNegative ? "negative" : ""}`}>
                      {row.change}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
