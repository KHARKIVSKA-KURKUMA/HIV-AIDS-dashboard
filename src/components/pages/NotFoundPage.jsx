import { Activity, Home, BookOpen } from "lucide-react";
import NavigationButton from "../UniversalComponents/NavigationButton";
import {
  PageWrapper,
  Container,
  Brand,
  ErrorWrapper,
  ErrorCode,
  PulseLine,
  Title,
  Description,
  ButtonGroup,
  Footer,
} from "../Services/NotFoundPage.styled";

export default function NotFoundPage() {
  return (
    <PageWrapper>
      <Container>
        <Brand>
          <Activity size={24} />
          HIV Forecast
        </Brand>

        <ErrorWrapper>
          <ErrorCode>404</ErrorCode>

          <PulseLine viewBox="0 0 320 100" aria-hidden="true">
            <path
              d="M0 50 H55 L70 35 L85 70 L105 10
                 L125 50 H195 L210 30 L225 65
                 L245 50 H320"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </PulseLine>
        </ErrorWrapper>

        <Title>Сторінку не знайдено</Title>

        <Description>
          Можливо, сторінку було переміщено, видалено або адреса містить
          помилку. Поверніться на головну сторінку або скористайтеся інструкцією
          користувача.
        </Description>

        <ButtonGroup>
          <NavigationButton to="/" icon={Home}>
            На головну
          </NavigationButton>

          <NavigationButton to="/guide" icon={BookOpen}>
            Інструкція
          </NavigationButton>
        </ButtonGroup>

        <Footer>HIV/AIDS Analytical Dashboard · Error 404</Footer>
      </Container>
    </PageWrapper>
  );
}
