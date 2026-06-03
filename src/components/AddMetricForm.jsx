import { useState } from "react";

const CATEGORIES = ["Revenue", "Growth", "Retention", "Marketing", "Expenses", "Other"];

export default function AddMetricForm({ onAdd }) {
  const [form, setForm] = useState({
    metric: "",
    value: "",
    category: CATEGORIES[0],
    change: "",
    date: new Date().toISOString().slice(0, 10),
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.metric.trim() || !form.value.trim()) return;
    onAdd({
      id: Date.now(),
      date: form.date,
      metric: form.metric.trim(),
      value: form.value.trim(),
      category: form.category,
      change: form.change.trim() || "—",
    });
    setForm({ metric: "", value: "", category: CATEGORIES[0], change: "", date: new Date().toISOString().slice(0, 10) });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2500);
  }

  return (
    <section className="form-section">
      <div className="section-header">
        <h2 className="section-title">Add New Metric</h2>
      </div>
      <form className="add-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="metric">Metric Name *</label>
            <input
              id="metric"
              name="metric"
              type="text"
              placeholder="e.g. MRR"
              value={form.metric}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="value">Value *</label>
            <input
              id="value"
              name="value"
              type="text"
              placeholder="e.g. $12,000"
              value={form.value}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select id="category" name="category" value={form.category} onChange={handleChange}>
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="change">Change %</label>
            <input
              id="change"
              name="change"
              type="text"
              placeholder="e.g. +5.2%"
              value={form.change}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="date">Date</label>
            <input id="date" name="date" type="date" value={form.date} onChange={handleChange} />
          </div>
        </div>
        <div className="form-footer">
          <button type="submit" className="btn-primary">
            + Add Metric
          </button>
          {submitted && <span className="success-msg">✓ Metric added!</span>}
        </div>
      </form>
    </section>
  );
}
