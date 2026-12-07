import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Activity,
  BarChart3,
  CalendarDays,
  TrendingUp,
} from "lucide-react";

import UkraineMap from "../MapComponents/UkraineMap";
import { useMapFilters } from "../MapComponents/useMapFilters";
import NavigationButton from "../UniversalComponents/NavigationButton";

import {
  MapWrapper,
  PageHeader,
  HeaderTop,
  BackButton,
  HeaderBadge,
  PageTitle,
  PageSubtitle,
  LinksBox,
  Controls,
  ControlGroup,
  ControlTitle,
  ToggleButtons,
  ToggleButton,
  Select,
  Footer,
} from "../MapComponents/UkraineMap.styled";

const MapPage = () => {
  const {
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
  } = useMapFilters();

  return (
    <MapWrapper>
      <PageHeader>
        <HeaderTop>
          <BackButton as={Link} to="/">
            <ArrowLeft size={18} />
            На головну
          </BackButton>

          <HeaderBadge>
            <Activity size={15} />
            HIV · Regional Analytics
          </HeaderBadge>
        </HeaderTop>

        <PageTitle>
          Інтерактивна
          <span> мапа України</span>
        </PageTitle>

        <PageSubtitle>
          Досліджуйте регіональний розподіл показників ВІЛ та СНІД, порівнюйте
          області й аналізуйте зміни за вибраний період.
        </PageSubtitle>
      </PageHeader>

      <Controls>
        <ControlGroup>
          <ControlTitle>
            <Activity size={16} />
            Показник
          </ControlTitle>

          <ToggleButtons>
            <ToggleButton
              type="button"
              $active={indicator === "HIV"}
              onClick={() => handleIndicatorChange("HIV")}
            >
              ВІЛ
            </ToggleButton>

            <ToggleButton
              type="button"
              $active={indicator === "AIDS"}
              onClick={() => handleIndicatorChange("AIDS")}
            >
              СНІД
            </ToggleButton>
          </ToggleButtons>
        </ControlGroup>

        <ControlGroup>
          <ControlTitle>
            <CalendarDays size={16} />
            Рік
          </ControlTitle>

          <Select value={year} onChange={handleYearChange}>
            {years.map((yearValue) => (
              <option key={yearValue} value={yearValue}>
                {yearValue}
              </option>
            ))}
          </Select>
        </ControlGroup>

        <ControlGroup>
          <ControlTitle>
            <CalendarDays size={16} />
            Місяць
          </ControlTitle>

          <Select value={month} onChange={handleMonthChange}>
            {availableMonths.map((item) => (
              <option key={item.key} value={item.key}>
                {item.label}
              </option>
            ))}
          </Select>
        </ControlGroup>
        <LinksBox>
          <NavigationButton to="/charts" icon={BarChart3}>
            Переглянути аналітику
          </NavigationButton>
          <NavigationButton to="/forecasting" icon={TrendingUp}>
            Прогнозування
          </NavigationButton>
        </LinksBox>
      </Controls>
      <UkraineMap
        indicator={indicator}
        year={year}
        month={month}
        currentData={currentData}
        selectedRegion={selectedRegion}
        setSelectedRegion={setSelectedRegion}
      />

      <Footer>
        <span>
          2026 National Aerospace University «Kharkiv Aviation Institute»
        </span>
        <span>Платформа епідеміологічної аналітики</span>
      </Footer>
    </MapWrapper>
  );
};

export default MapPage;
