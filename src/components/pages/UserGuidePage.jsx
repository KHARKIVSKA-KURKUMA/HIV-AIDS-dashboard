import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
} from "lucide-react";

import NavigationButton from "../UniversalComponents/NavigationButton";
import { userGuide } from "../Services/userGuid";

import {
  PageWrapper,
  TopBar,
  Hero,
  Badge,
  Title,
  Highlight,
  Description,
  BackButton,
} from "../ForecastingComponents/ForecastingPage.styled";

import {
  Container,
  GuideList,
  GuideCard,
  GuideHeader,
  GuideIcon,
  GuideHeading,
  GuideTitle,
  GuideDescription,
  Chevron,
  GuideContent,
  ContentList,
  GuideActions,
} from "../Services/UserGuidePage.styled";

export default function UserGuidePage() {
  const [expanded, setExpanded] = useState(["overview"]);

  const toggleSection = (id) => {
    setExpanded((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );
  };

  return (
    <PageWrapper>
      <TopBar>
        <BackButton as={Link} to="/">
          <ArrowLeft size={18} />
          На головну
        </BackButton>

        <Badge>
          <BookOpen size={16} />
          Довідковий центр
        </Badge>
      </TopBar>
      <Container>
        <Hero>
          <Title>
            Інструкція <Highlight>користувача</Highlight>
          </Title>

          <Description>
            Дізнайтеся, як працювати з аналітичною платформою, досліджувати
            статистичні дані та інтерпретувати результати прогнозування.
          </Description>
        </Hero>

        <GuideList>
          {userGuide.map((section) => {
            const Icon = section.icon;
            const isOpen = expanded.includes(section.id);

            return (
              <GuideCard key={section.id} $expanded={isOpen}>
                <GuideHeader
                  type="button"
                  id={`header-${section.id}`}
                  aria-expanded={isOpen}
                  aria-controls={`content-${section.id}`}
                  onClick={() => toggleSection(section.id)}
                >
                  <GuideIcon>
                    <Icon size={24} />
                  </GuideIcon>

                  <GuideHeading>
                    <GuideTitle>{section.title}</GuideTitle>

                    <GuideDescription>{section.description}</GuideDescription>
                  </GuideHeading>

                  <Chevron $expanded={isOpen}>
                    <ChevronDown size={22} />
                  </Chevron>
                </GuideHeader>

                <GuideContent
                  id={`content-${section.id}`}
                  aria-labelledby={`header-${section.id}`}
                  hidden={!isOpen}
                >
                  <ContentList as={section.ordered ? "ol" : "ul"}>
                    {section.content.map((text, index) => (
                      <li key={index}>{text}</li>
                    ))}
                  </ContentList>

                  {section.path && (
                    <GuideActions>
                      <NavigationButton to={section.path} icon={ArrowRight}>
                        {section.buttonLabel}
                      </NavigationButton>
                    </GuideActions>
                  )}
                </GuideContent>
              </GuideCard>
            );
          })}
        </GuideList>
      </Container>
    </PageWrapper>
  );
}
