import styled from "styled-components";

const Experience = () => {
  return (
    <Container id="Experience">
      <Title>Experience</Title>

      <Underline />

      <ExperienceContainer>
        <ExperienceCard>
          <CardContent>
            <JobTitle>Advanced Web Development Trainee</JobTitle>

            <Company>NAVTTAC | March 2025 - June 2025</Company>

            <Description>
              Completed hands-on training under the Prime Minister’s Skills
              Development Program in frontend (HTML, CSS, Bootstrap, JavaScript)
              and backend (PHP, Laravel). Worked on practical web projects,
              strengthening full-stack development skills and professional
              coding practices.
            </Description>
          </CardContent>
        </ExperienceCard>

        <ExperienceCard>
          <CardContent>
            <JobTitle>React & Next.Js Fellowship</JobTitle>

            <Company>Bytewise Limited | June 2024 - September 2024</Company>

            <Award>★ Awarded as a Top Performer of the Month</Award>

            <Description>
              This fellowship provided hands-on experience and a strong
              foundation in modern frontend development. I worked extensively
              with React to build responsive and reusable user interfaces, while
              using Material UI and Tailwind CSS to create clean, accessible,
              and visually consistent designs. The experience strengthened my
              understanding of component-based architecture and best practices
              for building frontend websites.
            </Description>
          </CardContent>
        </ExperienceCard>

        <ExperienceCard>
          <CardContent>
            <JobTitle>Web Dev Internship</JobTitle>

            <Company>Code Alpha | April 2024</Company>

            <Description>
              During this remote internship, I developed web applications using
              HTML, CSS, and JavaScript. I worked on multiple real-world
              projects and gained practical experience integrating APIs,
              improving functionality, and building interactive user interfaces
              following best development practices.
            </Description>
          </CardContent>
        </ExperienceCard>
      </ExperienceContainer>
    </Container>
  );
};

export default Experience;

const Container = styled.section`
  margin-top: 80px;

  @media (min-width: 768px) {
    margin-top: 112px;
  }
`;

const Title = styled.h2`
  text-align: center;
  font-size: 2rem;
  font-weight: bold;
  color: ${({ theme }) => theme.primary};

  @media (min-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Underline = styled.div`
  width: 160px;
  height: 2px;
  background: ${({ theme }) => theme.primary};
  margin: 12px auto 0;
`;

const ExperienceContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  margin-top: 56px;
`;

const ExperienceCard = styled.div`
  width: calc(100% - 40px);
  max-width: 1100px;

  background: ${({ theme }) => theme.cardBg};
  border-left: 4px solid ${({ theme }) => theme.primary};
  border-right: 4px solid ${({ theme }) => theme.primary};
  border-radius: 12px;
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.18);

  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 14px 30px rgba(0, 0, 0, 0.25);
  }

  @media (min-width: 768px) {
    width: calc(100% - 160px);
  }
`;

const CardContent = styled.div`
  padding: 28px;

  @media (min-width: 768px) {
    padding: 36px 64px;
  }
`;

const JobTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: bold;
  color: ${({ theme }) => theme.primary};
`;

const Company = styled.p`
  margin-top: 8px;
  color: ${({ theme }) => theme.secondaryText};
  font-size: 0.95rem;
`;

const Award = styled.p`
  margin-top: 12px;
  color: ${({ theme }) => theme.award};
  font-size: 0.95rem;
  font-weight: 600;
`;

const Description = styled.p`
  margin-top: 16px;
  color: ${({ theme }) => theme.text};
  line-height: 1.8;
`;
