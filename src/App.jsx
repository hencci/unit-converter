import React, { useState } from "react";
import Converter from "./components/Converter";
import { UNIT_LABELS } from "./utils/conversions";

export default function App() {
  // Keep input as string for better UX (preserve partial typing like "0.")
  const [value, setValue] = useState("100");
  const [fromUnit, setFromUnit] = useState("m");
  const [toUnit, setToUnit] = useState("km");

  // small helper to swap units
  const swap = () => {
    setFromUnit((prev) => {
      setToUnit(prev);
      return toUnit;
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-white">
      <div className="w-full max-w-3xl">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-slate-900">
            Simple Unit Converter
          </h1>
          <p className="text-sm text-slate-500 mt-2">
            Convert between meters, kilometers and miles.
          </p>
        </div>

        <div className="flex gap-4 flex-col md:flex-row">
          <Converter
            value={value}
            onChangeValue={(v) => setValue(v)}
            fromUnit={fromUnit}
            toUnit={toUnit}
            onChangeFromUnit={(u) => setFromUnit(u)}
            onChangeToUnit={(u) => setToUnit(u)}
          />

          <div className="w-full md:w-80 bg-accent-blue rounded-2xl p-4">
            <h3 className="font-semibold text-slate-800 mb-2">Quick actions</h3>
            <p className="text-sm text-slate-600 mb-4">
              Swap units or reset to defaults.
            </p>
            <div className="flex gap-2">
              <button
                onClick={swap}
                className="flex-1 rounded-md border border-slate-200 px-3 py-2 text-sm font-medium shadow-sm hover:bg-white/50"
              >
                Swap units
              </button>
              <button
                onClick={() => {
                  setValue("1");
                  setFromUnit("m");
                  setToUnit("km");
                }}
                className="rounded-md border border-slate-200 px-3 py-2 text-sm font-medium shadow-sm bg-white"
              >
                Reset
              </button>
            </div>

            <div className="mt-4 text-xs text-slate-600">
              <div>Supported units:</div>
              <ul className="list-disc ml-5">
                {Object.entries(UNIT_LABELS).map(([k, label]) => (
                  <li key={k}>{label}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <footer className="mt-8 text-xs text-slate-400 text-center">
          Made with React + Vite • Tailwind
        </footer>
      </div>
    </div>
  );
}
