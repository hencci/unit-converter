import React from "react";

/* Reusable input for numeric values. Keeps input as string to avoid losing user typing (like "0."). It calls onChange with the raw string.*/
export default function NumericInput({ value, onChange, placeholder = "0" }) {
  return (
    <input
      inputMode="decimal"
      pattern="[0-9]*([.,][0-9]+)?"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
      placeholder={placeholder}
    />
  );
}
