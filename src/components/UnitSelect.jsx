import React from "react";

/* Small reusable dropdown component for selecting units.*/
export default function UnitSelect({ value, onChange, id, options = [] }) {
  return (
    <select
      id={id}
      className="block w-full rounded-md border border-slate-200 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}
