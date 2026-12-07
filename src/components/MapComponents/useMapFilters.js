import { useMemo, useState } from "react";

import HIVStats from "../../../data/HIVStats.json";

import { getYears, getAvailableMonths, getLatestPeriod } from "./mapUtils";

const years = getYears();
const latestPeriod = getLatestPeriod(years);

export const useMapFilters = () => {
  const [indicator, setIndicator] = useState("HIV");
  const [year, setYear] = useState(latestPeriod.year);
  const [month, setMonth] = useState(latestPeriod.month);
  const [selectedRegion, setSelectedRegion] = useState(null);

  const availableMonths = useMemo(() => getAvailableMonths(year), [year]);

  const currentData = useMemo(
    () => HIVStats?.[year]?.[month] ?? {},
    [year, month],
  );

  const handleIndicatorChange = (nextIndicator) => {
    setIndicator(nextIndicator);
    setSelectedRegion(null);
  };

  const handleYearChange = (event) => {
    const nextYear = event.target.value;
    const months = getAvailableMonths(nextYear);

    setYear(nextYear);

    if (!months.some((item) => item.key === month)) {
      setMonth(months[months.length - 1]?.key ?? "");
    }

    setSelectedRegion(null);
  };

  const handleMonthChange = (event) => {
    setMonth(event.target.value);
    setSelectedRegion(null);
  };

  return {
    indicator,
    year,
    month,
    years,
    availableMonths,
    currentData,
    selectedRegion,
    setSelectedRegion,
    handleIndicatorChange,
    handleYearChange,
    handleMonthChange,
  };
};
