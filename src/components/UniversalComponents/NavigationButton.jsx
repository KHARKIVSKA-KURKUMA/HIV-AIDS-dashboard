import { Link } from "react-router-dom";
import { StyledButton } from "./NavigationButton.styled";

export default function NavigationButton({ to, icon: Icon, children }) {
  return (
    <StyledButton as={Link} to={to}>
      {Icon && <Icon size={20} />}
      <span>{children}</span>
    </StyledButton>
  );
}
