import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  BarChart3,
  MapPinned,
  TrendingUp,
  BookOpen,
} from "lucide-react";

import data from "../../../data/HIVStats.json";
import { MONTHS, MONTH_LABELS } from "../consts";
import { getUkraineStats } from "../../utils/getUkraineStats";
import { features } from "../consts/features";

import {
  Container,
  Hero,
  HeroContent,
  Badge,
  Title,
  GradientText,
  Description,
  ButtonGroup,
  Visual,
  VisualCard,
  VisualHeader,
  VisualBars,
  Bar,
  FeaturesSection,
  SectionHeading,
  FeaturesGrid,
  FeatureCard,
  IconBox,
  FeatureTitle,
  FeatureDescription,
  Footer,
} from "./Home.styled";

import NavigationButton from "../UniversalComponents/NavigationButton";

const formatNumber = (value) => new Intl.NumberFormat("uk-UA").format(value);

const Home = () => {
  const chartData = useMemo(() => {
    const years = Object.keys(data).sort((a, b) => Number(b) - Number(a));

    const latestYear = years.find((year) =>
      MONTHS.some((month) => {
        const monthData = data[year]?.[month];
        const ukraine = getUkraineStats(monthData);

        return ukraine?.HIV?.cases != null;
      }),
    );

    if (!latestYear) {
      return {
        year: null,
        values: [],
      };
    }

    const values = MONTHS.map((month) => {
      const monthData = data[latestYear]?.[month];
      const ukraine = getUkraineStats(monthData);

      const rawCases = ukraine?.HIV?.cases;

      const cases =
        rawCases == null || rawCases === "" ? null : Number(rawCases);

      return {
        month,
        label: MONTH_LABELS[month],
        cases: cases !== null && Number.isFinite(cases) ? cases : null,
        isEstimated: ukraine?.derivedFromRegions ?? false,
      };
    });

    return {
      year: latestYear,
      values,
    };
  }, []);

  const maxCases = Math.max(
    1,
    ...chartData.values
      .filter((item) => item.cases !== null)
      .map((item) => item.cases),
  );

  return (
    <Container>
      <Hero>
        <HeroContent>
          <Badge>
            <Activity size={15} />
            Аналітична платформа HIV Forecast
          </Badge>

          <Title>
            Аналіз та прогнозування
            <GradientText> захворюваності на ВІЛ</GradientText> в Україні
          </Title>

          <Description>
            Інтерактивна система моніторингу епідеміологічних показників.
            Досліджуйте регіональні відмінності, аналізуйте динаміку
            захворюваності та прогнозуйте майбутні тенденції.
          </Description>

          <ButtonGroup>
            <NavigationButton to="/charts" icon={BarChart3}>
              Аналітика
            </NavigationButton>

            <NavigationButton to="/map" icon={MapPinned}>
              Карта
            </NavigationButton>

            <NavigationButton to="/forecasting" icon={TrendingUp}>
              Прогнозування
            </NavigationButton>
            <NavigationButton to="/guide" icon={BookOpen}>
              Інструкція
            </NavigationButton>
          </ButtonGroup>
        </HeroContent>

        <Visual>
          <VisualCard>
            <VisualHeader>
              <span>
                <Activity size={18} />
                Моніторинг показників
              </span>
            </VisualHeader>

            <div className="visual-title">Динаміка випадків ВІЛ</div>

            <div className="visual-subtitle">
              Україна · {chartData.year ?? "Немає даних"}
            </div>

            <VisualBars>
              {chartData.values.map((item) => (
                <Bar
                  key={item.month}
                  $height={
                    item.cases === null ? 0 : (item.cases / maxCases) * 100
                  }
                  $active={item.cases !== null && item.cases === maxCases}
                  title={
                    item.cases === null
                      ? `${item.label}: немає даних`
                      : `${item.label}: ${formatNumber(item.cases)} випадків`
                  }
                  aria-label={
                    item.cases === null
                      ? `${item.label}: немає даних`
                      : `${item.label}: ${formatNumber(
                          item.cases,
                        )} випадків ВІЛ`
                  }
                />
              ))}
            </VisualBars>

            <div className="visual-footer">
              <span>Січень</span>
              <span>
                {chartData.year ? `${chartData.year} рік` : "Немає даних"}
              </span>
              <span>Грудень</span>
            </div>
          </VisualCard>
        </Visual>
      </Hero>

      <FeaturesSection>
        <SectionHeading>
          <span>МОЖЛИВОСТІ ПЛАТФОРМИ</span>

          <h2>Інструменти для дослідження даних</h2>

          <p>
            Від візуалізації статистики до прогнозування майбутніх тенденцій.
          </p>
        </SectionHeading>

        <FeaturesGrid>
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <FeatureCard as={Link} to={feature.path} key={feature.title}>
                <IconBox>
                  <Icon size={25} />
                </IconBox>
                <FeatureTitle>{feature.title}</FeatureTitle>
                <FeatureDescription>{feature.description}</FeatureDescription>
              </FeatureCard>
            );
          })}
        </FeaturesGrid>
      </FeaturesSection>

      <Footer>
        <span>
          2026 National Aerospace University «Kharkiv Aviation Institute»
        </span>
        <span>Платформа епідеміологічної аналітики</span>
      </Footer>
    </Container>
  );
};

export default Home;
