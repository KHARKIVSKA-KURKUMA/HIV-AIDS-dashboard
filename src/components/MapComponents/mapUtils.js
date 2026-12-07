import HIVStats from "../../../data/HIVStats.json";
import { MONTHS } from "../../../data/month";

export const COLORS = ["#d9f5f7", "#8bdde8", "#40b9d4", "#247fae", "#174b82"];

export const NO_DATA_COLOR = "#40536a";

export const GEO_URL = `${import.meta.env.BASE_URL}ukraine_map.json`;

export const formatNumber = (value) =>
  value == null || !Number.isFinite(Number(value))
    ? "—"
    : new Intl.NumberFormat("uk-UA", {
        maximumFractionDigits: 2,
      }).format(Number(value));

export const getColor = (rate, minRate, maxRate) => {
  if (rate == null || !Number.isFinite(Number(rate))) {
    return NO_DATA_COLOR;
  }

  if (maxRate === minRate) {
    return COLORS[2];
  }

  const normalized = (Number(rate) - minRate) / (maxRate - minRate);

  const index = Math.min(
    COLORS.length - 1,
    Math.max(0, Math.floor(normalized * COLORS.length)),
  );

  return COLORS[index];
};

export const getYears = () =>
  Object.keys(HIVStats).sort((a, b) => Number(b) - Number(a));

export const getAvailableMonths = (year) =>
  MONTHS.filter((item) => HIVStats?.[year]?.[item.key]);

export const getLatestPeriod = (years) => {
  for (const year of years) {
    const months = getAvailableMonths(year);

    if (months.length) {
      return {
        year,
        month: months[months.length - 1].key,
      };
    }
  }

  return {
    year: years[0] ?? "",
    month: MONTHS[0]?.key ?? "january",
  };
};

export const getRates = (currentData, indicator) =>
  Object.entries(currentData)
    .filter(([name]) => name !== "Україна")
    .map(([, region]) => region?.[indicator]?.rate)
    .filter((value) => value != null && Number.isFinite(Number(value)))
    .map(Number);
