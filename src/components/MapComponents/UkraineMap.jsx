import { useMemo } from "react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import PropTypes from "prop-types";
import { MapPinned, X, Info, TrendingUp } from "lucide-react";
import { getRegionName } from "../../../data/regionNames";
import { MONTHS } from "../../../data/month";
import { MAP_TO_JSON } from "../../../data/mapToJson";

import {
  GEO_URL,
  COLORS,
  NO_DATA_COLOR,
  formatNumber,
  getColor,
  getRates,
} from "./mapUtils";

import {
  MapSection,
  MapHeader,
  MapTitle,
  MapSubtitle,
  MapContent,
  MapContainer,
  MapSidePanel,
  Unit,
  Legend,
  LegendTitle,
  LegendItems,
  LegendItem,
  LegendColor,
  InfoCard,
  InfoCardHeader,
  InfoTitle,
  InfoType,
  InfoRow,
  CloseButton,
  NoData,
  MapHint,
} from "./UkraineMap.styled";

export default function UkraineMap({
  indicator,
  year,
  month,
  currentData,
  selectedRegion,
  setSelectedRegion,
}) {
  const rates = useMemo(
    () => getRates(currentData, indicator),
    [currentData, indicator],
  );

  const minRate = rates.length ? Math.min(...rates) : 0;
  const maxRate = rates.length ? Math.max(...rates) : 0;

  const indicatorLabel = indicator === "HIV" ? "ВІЛ" : "СНІД";

  const handleRegionClick = (geo) => {
    const mapRegionName = getRegionName(geo);
    const jsonRegionName = MAP_TO_JSON[mapRegionName] || mapRegionName;

    setSelectedRegion({
      name: mapRegionName,
      data: currentData?.[jsonRegionName] ?? null,
    });
  };
  return (
    <MapSection>
      <MapHeader>
        <div>
          <MapTitle>
            <MapPinned size={22} />
            Захворюваність на {indicatorLabel}
          </MapTitle>

          <MapSubtitle>
            {MONTHS.find((m) => m.key === month)?.label} {year}
          </MapSubtitle>
        </div>

        <Unit>
          <TrendingUp size={16} />
          На 100 тис. населення
        </Unit>
      </MapHeader>

      <MapContent $hasSelection={!!selectedRegion}>
        <MapContainer>
          <ComposableMap
            projection="geoMercator"
            projectionConfig={{
              center: [31, 49],
              scale: 2200,
            }}
            width={800}
            height={600}
            style={{
              width: "100%",
              height: "auto",
            }}
          >
            <Geographies geography={GEO_URL}>
              {({ geographies, borders, outline }) => (
                <>
                  {geographies.map((geo) => {
                    const mapRegionName = getRegionName(geo);

                    const jsonRegionName =
                      MAP_TO_JSON[mapRegionName] || mapRegionName;

                    const regionData = currentData?.[jsonRegionName];
                    const rate = regionData?.[indicator]?.rate;

                    const fill = getColor(rate, minRate, maxRate);

                    const isSelected = selectedRegion?.name === mapRegionName;

                    return (
                      <Geography
                        key={geo.rsmKey}
                        geography={geo}
                        fill={fill}
                        stroke={isSelected ? "#67e8f9" : "#1b3047"}
                        strokeWidth={isSelected ? 2.5 : 0.8}
                        onClick={() => handleRegionClick(geo)}
                        style={{
                          default: {
                            outline: "none",
                          },
                          hover: {
                            fill: "#67e8f9",
                            outline: "none",
                            cursor: "pointer",
                          },
                          pressed: {
                            outline: "none",
                          },
                        }}
                      />
                    );
                  })}

                  {borders?.svgPath && (
                    <path
                      d={borders.svgPath}
                      fill="none"
                      stroke="#1b3047"
                      strokeWidth={0.7}
                      pointerEvents="none"
                    />
                  )}

                  {outline?.svgPath && (
                    <path
                      d={outline.svgPath}
                      fill="none"
                      stroke="#67e8f9"
                      strokeWidth={1.3}
                      pointerEvents="none"
                    />
                  )}
                </>
              )}
            </Geographies>
          </ComposableMap>
        </MapContainer>

        {selectedRegion && (
          <MapSidePanel>
            <InfoCard>
              <InfoCardHeader>
                <div>
                  <InfoType>
                    <MapPinned size={15} />
                    Обраний регіон
                  </InfoType>

                  <InfoTitle>{selectedRegion.name}</InfoTitle>
                </div>

                <CloseButton
                  type="button"
                  onClick={() => setSelectedRegion(null)}
                  aria-label="Закрити інформацію"
                >
                  <X size={20} />
                </CloseButton>
              </InfoCardHeader>

              {selectedRegion.data ? (
                <>
                  <InfoRow>
                    <span>Зареєстровані випадки {indicatorLabel}</span>
                    <strong>
                      {formatNumber(selectedRegion.data?.[indicator]?.cases)}
                    </strong>
                  </InfoRow>

                  <InfoRow>
                    <span>Показник на 100 тис.</span>
                    <strong>
                      {formatNumber(selectedRegion.data?.[indicator]?.rate)}
                    </strong>
                  </InfoRow>

                  {indicator === "AIDS" && (
                    <>
                      <InfoRow>
                        <span>Померло</span>
                        <strong>
                          {formatNumber(selectedRegion.data?.AIDS?.mortality)}
                        </strong>
                      </InfoRow>

                      <InfoRow>
                        <span>Смертність на 100 тис.</span>
                        <strong>
                          {formatNumber(
                            selectedRegion.data?.AIDS?.mortality_rate,
                          )}
                        </strong>
                      </InfoRow>
                    </>
                  )}
                </>
              ) : (
                <NoData>
                  Для цього регіону немає даних за вибраний період.
                </NoData>
              )}
            </InfoCard>
          </MapSidePanel>
        )}
      </MapContent>

      <Legend>
        <LegendTitle>Інтенсивний показник на 100 тис. населення</LegendTitle>

        <LegendItems>
          {rates.length > 0 &&
            COLORS.map((color, index) => {
              const step = (maxRate - minRate) / COLORS.length;

              const from = minRate + step * index;
              const to =
                index === COLORS.length - 1
                  ? maxRate
                  : minRate + step * (index + 1);

              return (
                <LegendItem key={color}>
                  <LegendColor $color={color} />
                  <span>
                    {from.toFixed(1)} – {to.toFixed(1)}
                  </span>
                </LegendItem>
              );
            })}

          <LegendItem>
            <LegendColor $color={NO_DATA_COLOR} />
            <span>Немає даних</span>
          </LegendItem>
        </LegendItems>
      </Legend>

      <MapHint>
        <Info size={16} />
        Натисніть на область, щоб переглянути детальну статистику.
      </MapHint>
    </MapSection>
  );
}

UkraineMap.propTypes = {
  indicator: PropTypes.oneOf(["HIV", "AIDS"]).isRequired,
  year: PropTypes.string.isRequired,
  month: PropTypes.string.isRequired,
  currentData: PropTypes.object.isRequired,
  selectedRegion: PropTypes.shape({
    name: PropTypes.string.isRequired,
    data: PropTypes.object,
  }),
  setSelectedRegion: PropTypes.func.isRequired,
};
