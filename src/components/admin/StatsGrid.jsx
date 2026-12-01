import React from 'react';

// items = [{ label, value, color? }]
export default function StatsGrid({ items }) {
  return (
    <div className="stats-grid">
      {items.map((item) => (
        <div className="stat-card" key={item.label}>
          <div className="stat-label">{item.label}</div>
          <div className="stat-value" style={item.color ? { color: item.color } : undefined}>
            {item.value}
          </div>
        </div>
      ))}
    </div>
  );
}
