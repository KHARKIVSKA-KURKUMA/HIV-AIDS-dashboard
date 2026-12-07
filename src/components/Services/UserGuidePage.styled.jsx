import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const GuideList = styled.div`
  display: flex;
  flex-direction: row;
  gap: 16px;
  max-width: 1000px;
  flex-wrap: wrap;
  justify-content: space-between;
  align-content: center;
`;

export const GuideCard = styled.section`
  overflow: hidden;
  background: #111f33;
  border: 1px solid ${({ $expanded }) => ($expanded ? "#38bdf8" : "#263b52")};
  border-radius: 16px;
  min-width: 1000px;
  transition:
    border-color 0.25s ease,
    box-shadow 0.25s ease;
  &:hover {
    border-color: #38bdf8;
    box-shadow: 0 6px 24px rgba(56, 189, 248, 0.06);
  }
`;

export const GuideHeader = styled.button`
  display: flex;
  align-items: center;
  gap: 20px;

  width: 100%;
  padding: 22px 24px;

  background: transparent;
  border: none;

  color: inherit;
  font-family: inherit;
  text-align: left;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid #38bdf8;
    outline-offset: -3px;
  }

  @media (max-width: 600px) {
    padding: 16px;
    gap: 12px;
  }
`;

export const GuideIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: 48px;
  height: 48px;

  color: #38bdf8;
  background: rgba(56, 189, 248, 0.1);
  border-radius: 12px;
`;

export const GuideHeading = styled.span`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
`;

export const GuideTitle = styled.span`
  color: #f1f5f9;
  font-size: 18px;
  font-weight: 600;
`;

export const GuideDescription = styled.span`
  color: #94a3b8;
  font-size: 14px;
  line-height: 1.5;
`;

export const Chevron = styled.span`
  display: flex;
  align-items: center;
  flex-shrink: 0;
  color: #38bdf8;
  transform: rotate(${({ $expanded }) => ($expanded ? "180deg" : "0deg")});
  transition: transform 0.25s ease;
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const GuideContent = styled.div`
  padding: 24px;
  border-top: 1px solid #263b52;

  @media (max-width: 600px) {
    padding: 18px;
  }
`;

export const ContentList = styled.ul`
  margin: 0;
  padding-left: 22px;

  color: #cbd5e1;
  font-size: 15px;
  line-height: 1.8;

  li {
    padding-left: 5px;
    margin-bottom: 12px;
  }

  li:last-child {
    margin-bottom: 0;
  }

  li::marker {
    color: #38bdf8;
  }
`;

export const GuideActions = styled.div`
  display: flex;
  width: fit-content;
  max-width: 100%;
  margin-top: 24px;
`;
