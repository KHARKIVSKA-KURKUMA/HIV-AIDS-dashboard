import { Link } from "react-router-dom";
import {
  ArrowLeft,
  TrendingUp,
  ChartNoAxesCombined,
  Info,
  ExternalLink,
} from "lucide-react";

import {
  PageWrapper,
  Container,
  TopBar,
  BackButton,
  Hero,
  Badge,
  Title,
  Highlight,
  Description,
  StatsGrid,
  StatCard,
  IconBox,
  StatValue,
  StatLabel,
  ForecastSection,
  SectionHeader,
  SectionTitle,
  ExternalButton,
  ForecastFrame,
  InfoBox,
  Footer,
} from "../ForecastingComponents/ForecastingPage.styled";

import { FORECAST_STATS } from "../consts";

const FORECAST_URL = "https://hiv-forecast-ukraine.streamlit.app/";

export default function ForecastingPage() {
  return (
    <PageWrapper>
      <Container>
        <TopBar>
          <BackButton as={Link} to="/">
            <ArrowLeft size={18} />
            На головну
          </BackButton>
        </TopBar>

        <Hero>
          <Badge>
            <TrendingUp size={16} />
            HIV Forecast
          </Badge>

          <Title>
            Прогнозування <Highlight>захворюваності на ВІЛ</Highlight>
          </Title>

          <Description>
            Досліджуйте майбутню динаміку кількості нових випадків ВІЛ в Україні
            на основі історичних даних та статистичних моделей часових рядів.
          </Description>
        </Hero>

        <StatsGrid>
          {FORECAST_STATS.map(({ icon: Icon, value, label }) => (
            <StatCard key={label}>
              <IconBox>
                <Icon size={24} />
              </IconBox>

              <StatValue>{value}</StatValue>
              <StatLabel>{label}</StatLabel>
            </StatCard>
          ))}
        </StatsGrid>

        <ForecastSection>
          <SectionHeader>
            <SectionTitle>
              <ChartNoAxesCombined size={22} />
              Інтерактивний модуль прогнозування
            </SectionTitle>

            <ExternalButton
              href={FORECAST_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Відкрити окремо
              <ExternalLink size={16} />
            </ExternalButton>
          </SectionHeader>

          <ForecastFrame
            src={`${FORECAST_URL}?embed=true&embed_options=dark_theme`}
            title="HIV Incidence Forecasting"
          />
        </ForecastSection>

        <InfoBox>
          <Info size={20} />

          <p>
            Прогнозовані значення є статистичними оцінками, точність яких
            залежить від повноти та якості історичних даних. Результати
            призначені для аналітичних і дослідницьких цілей.
          </p>
        </InfoBox>
      </Container>
      <Footer>
        <span>
          © 2026 National Aerospace University «Kharkiv Aviation Institute»
        </span>
        <span>Платформа епідеміологічної аналітики</span>
      </Footer>
    </PageWrapper>
  );
}
