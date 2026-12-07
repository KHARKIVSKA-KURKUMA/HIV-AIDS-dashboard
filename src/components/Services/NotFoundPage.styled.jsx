import styled, { keyframes } from "styled-components";

const pulse = keyframes`
  0%, 100% {
    opacity: 0.3;
  }

  50% {
    opacity: 0.8;
  }
`;

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(15px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const PageWrapper = styled.main`
  display: flex;
  align-items: center;
  justify-content: center;

  box-sizing: border-box;
  min-height: 100vh;
  padding: 32px 20px;

  background:
    radial-gradient(
      ellipse at center,
      rgba(56, 189, 248, 0.08),
      transparent 55%
    ),
    #0b1425;

  color: #f1f5f9;
`;

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  width: 100%;
  max-width: 650px;

  text-align: center;

  animation: ${fadeIn} 0.6s ease both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const Brand = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;

  margin-bottom: 32px;

  color: #38bdf8;
  font-size: 17px;
  font-weight: 600;
`;

export const ErrorWrapper = styled.div`
  position: relative;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 100%;
  max-width: 440px;
`;

export const ErrorCode = styled.span`
  display: block;

  font-size: clamp(110px, 20vw, 220px);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.06em;

  background: linear-gradient(135deg, #38d5e5, #60a5fa);

  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;

  filter: drop-shadow(0 0 30px rgba(56, 189, 248, 0.15));
`;

export const PulseLine = styled.svg`
  position: absolute;
  top: 50%;
  left: 0;

  width: 100%;

  color: #bae6fd;
  transform: translateY(-50%);
  pointer-events: none;

  animation: ${pulse} 3s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 0.5;
  }
`;

export const Title = styled.h1`
  margin: 24px 0 16px;

  color: #f1f5f9;
  font-size: clamp(26px, 4vw, 40px);
  font-weight: 700;
  letter-spacing: -0.8px;
`;

export const Description = styled.p`
  max-width: 500px;
  margin: 0;

  color: #94a3b8;
  font-size: 16px;
  line-height: 1.8;
`;

export const ButtonGroup = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  width: 100%;
  max-width: 420px;
  margin-top: 32px;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

export const Footer = styled.footer`
  width: 100%;
  margin-top: 48px;
  padding-top: 24px;

  border-top: 1px solid #263b52;

  color: #64748b;
  font-size: 13px;
  line-height: 1.6;
`;
