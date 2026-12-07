import styled from "styled-components";

export const PageWrapper = styled.main`
  min-height: 100vh;
  color: #f1f5f9;

  background:
    radial-gradient(
      ellipse at 85% 0%,
      rgba(56, 189, 248, 0.09),
      transparent 40%
    ),
    #0b1425;

  font-family: inherit;

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }
`;

export const Container = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  padding: 32px 48px 48px;

  @media (max-width: 768px) {
    padding: 20px 16px 32px;
  }
`;

export const TopBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 48px;
`;

export const BackButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;

  padding: 12px 18px;

  color: #cbd5e1;
  background: rgba(15, 23, 42, 0.6);
  border: 1px solid #334155;
  border-radius: 12px;

  font-size: 14px;
  font-weight: 500;
  text-decoration: none;

  transition: all 0.25s ease;

  &:hover {
    color: #38bdf8;
    border-color: #38bdf8;
    transform: translateX(-3px);
  }

  &:focus-visible {
    outline: 2px solid #38bdf8;
    outline-offset: 4px;
  }
`;

export const Hero = styled.section`
  max-width: 900px;
  margin-bottom: 40px;
`;

export const Badge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;

  padding: 8px 14px;
  margin-bottom: 20px;

  color: #38bdf8;
  background: rgba(56, 189, 248, 0.08);
  border: 1px solid rgba(56, 189, 248, 0.2);
  border-radius: 30px;

  font-size: 13px;
  font-weight: 500;
`;

export const Title = styled.h1`
  margin: 0 0 20px;

  color: #f8fafc;
  font-size: clamp(32px, 4vw, 52px);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -1.5px;
`;

export const Highlight = styled.span`
  color: #38bdf8;
`;

export const Description = styled.p`
  max-width: 780px;
  margin: 0;

  color: #94a3b8;
  font-size: 17px;
  line-height: 1.8;
`;

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  margin-bottom: 32px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;

export const StatCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  padding: 24px;

  background: #111f33;
  border: 1px solid #263b52;
  border-radius: 18px;

  transition:
    transform 0.25s ease,
    border-color 0.25s ease,
    box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: #38bdf8;
    box-shadow: 0 8px 30px rgba(56, 189, 248, 0.1);
  }
`;

export const IconBox = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 48px;
  height: 48px;
  margin-bottom: 18px;

  color: #38bdf8;
  background: rgba(56, 189, 248, 0.1);
  border-radius: 12px;
`;

export const StatValue = styled.h3`
  margin: 0 0 8px;

  color: #f1f5f9;
  font-size: 25px;
  font-weight: 600;
`;

export const StatLabel = styled.p`
  margin: 0;

  color: #94a3b8;
  font-size: 14px;
`;

export const ForecastSection = styled.section`
  overflow: hidden;

  background: #111f33;
  border: 1px solid #263b52;
  border-radius: 20px;

  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
`;

export const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;

  gap: 16px;
  padding: 22px 24px;

  border-bottom: 1px solid #263b52;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;

export const SectionTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: 12px;

  margin: 0;

  color: #f1f5f9;
  font-size: 18px;
  font-weight: 600;

  svg {
    color: #38bdf8;
    flex-shrink: 0;
  }
`;

export const ExternalButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;

  padding: 10px 14px;

  color: #94a3b8;
  border: 1px solid #334155;
  border-radius: 10px;

  font-size: 13px;
  text-decoration: none;

  transition: all 0.25s ease;

  &:hover {
    color: #38bdf8;
    border-color: #38bdf8;
  }

  &:focus-visible {
    outline: 2px solid #38bdf8;
    outline-offset: 4px;
  }
`;

export const ForecastFrame = styled.iframe`
  display: block;

  width: 100%;
  height: 85vh;
  min-height: 700px;

  border: none;
  background: #0b1425;

  @media (max-width: 768px) {
    min-height: 650px;
  }
`;

export const InfoBox = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 14px;

  margin-top: 24px;
  padding: 18px 22px;

  background: rgba(56, 189, 248, 0.05);
  border: 1px solid rgba(56, 189, 248, 0.15);
  border-radius: 14px;

  svg {
    color: #38bdf8;
    flex-shrink: 0;
    margin-top: 2px;
  }

  p {
    margin: 0;

    color: #94a3b8;
    font-size: 14px;
    line-height: 1.7;
  }
`;

export const Footer = styled.footer`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  max-width: 1280px;
  margin: 0 auto;
  padding: 28px 32px;
  border-top: 1px solid #25364b;
  color: #8497b0;
  font-size: 12px;

  @media (max-width: 600px) {
    flex-direction: column;
    text-align: center;
    align-items: center;
  }
`;
