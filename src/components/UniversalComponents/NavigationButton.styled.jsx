import styled from "styled-components";

export const StyledButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  box-sizing: border-box;
  width: 100%;
  min-height: 58px;
  padding: 16px 20px;

  background: #142235;
  color: #e2e8f0;

  border: 1px solid #334b65;
  border-radius: 12px;

  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;

  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;

  transition:
    background 0.25s ease,
    color 0.25s ease,
    border-color 0.25s ease,
    transform 0.25s ease,
    box-shadow 0.25s ease;

  svg {
    color: #38bdf8;
    flex-shrink: 0;
    transition: color 0.25s ease;
  }

  &:hover {
    background: linear-gradient(135deg, #38d5e5, #60a5fa);

    color: #0b1425;
    border-color: transparent;

    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(56, 189, 248, 0.2);

    svg {
      color: #0b1425;
    }
  }

  &:active {
    transform: translateY(0);
  }

  &:focus-visible {
    outline: 2px solid #38bdf8;
    outline-offset: 4px;
  }
`;
