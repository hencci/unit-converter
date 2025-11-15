import React, { useMemo } from "react";
import UnitSelect from "./UnitSelect";
import NumericInput from "./NumericInput";
import { convert, UNIT_LABELS } from "../utils/conversions";

/* Main conversion card. Keeps minimal state in parent (App) and receives props to be pure and easy to test/reuse.*/
export default function Converter({
  fromUnit,
  toUnit,
  value,
  onChangeValue,
  onChangeFromUnit,
  onChangeToUnit,
}) {
  // Compute converted value — memoized so we don't recalc unnecessarily
  const result = useMemo(() => {
    const r = convert(value, fromUnit, toUnit);
    return r;
  }, [value, fromUnit, toUnit]);

  // Format result for display: show up to 6 significant digits and remove trailing zeros
  const display = useMemo(() => {
    if (Number.isNaN(result)) return "—";
    // use toPrecision for significant digits but guard for very large/small
    const formatted = Number(result).toPrecision(6);
    // Remove unnecessary zeros/trailing decimal when safe
    return Number(formatted).toString();
  }, [result]);

  const options = Object.entries(UNIT_LABELS).map(([value, label]) => ({
    value,
    label,
  }));

  return (
    <div className="max-w-xl w-full bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-lg font-semibold text-slate-800 mb-4">
        Unit Converter
      </h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:items-end">
        <div className="md:col-span-2">
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Value
          </label>
          <NumericInput
            value={value}
            onChange={onChangeValue}
            placeholder="Enter value"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            From
          </label>
          <UnitSelect
            value={fromUnit}
            onChange={onChangeFromUnit}
            id="from-unit"
            options={options}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            To
          </label>
          <UnitSelect
            value={toUnit}
            onChange={onChangeToUnit}
            id="to-unit"
            options={options}
          />
        </div>
      </div>

      <div className="mt-6 border-t pt-4">
        <div className="flex items-center gap-3">
          <div className="px-3 py-2 rounded-lg bg-accent-blue text-sm font-medium">
            Result
          </div>
          <div className="text-xl font-semibold">
            {display}{" "}
            <span className="text-sm text-slate-500">
              {UNIT_LABELS[toUnit]}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
