// We use meters as the canonical base unit for conversions.
const metersPer = {
  m: 1,
  km: 1000,
  mi: 1609.344, //1 mile = 1609.344 meters
};

export function convert(value, fromUnit, toUnit) {
  if (value === "" || value === null || Number.isNaN(Number(value))) return NaN;
  const n = Number(value);
  if (!Object.prototype.hasOwnProperty.call(metersPer, fromUnit))
    throw new Error("Unsupported `fromUnit`");
  if (!Object.prototype.hasOwnProperty.call(metersPer, toUnit))
    throw new Error("Unsupported `toUnit`");

  const meters = n * metersPer[fromUnit];
  const result = meters / metersPer[toUnit];
  return result;
}

export const UNIT_LABELS = {
  m: "Meters (m)",
  km: "Kilometers (km)",
  mi: "Miles (mi)",
};
