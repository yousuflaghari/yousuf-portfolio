import Profile_icon from "../../assets/profile.jpg";
import styled from "styled-components";

const About = () => {
  return (
    <Container id="About">
      <Title>About me</Title>

      <Underline />

      <Content>
        <Image src={Profile_icon} alt="profile icon" />

        <TextSection>
          <Heading>Web Developer</Heading>

          <Description>
            I&apos;m Sehar Tahir, A passionate Web Developer focused on building
            clean, responsive, and high-performing web applications.
            <br />
            <br />
            <Arrow>&#10148;</Arrow> I love turning ideas into interactive
            digital experiences that are both visually appealing and
            user-friendly.
            <br />
            <Arrow>&#10148;</Arrow> I pay attention to the small details that
            make a website feel smooth, modern, and intuitive.
            <br />
            <Arrow>&#10148;</Arrow> My journey started with frontend
            development, where I developed a strong sense of design and user
            experience.
            <br />
            <Arrow>&#10148;</Arrow> Now, I&apos;m expanding into backend
            development and growing as a full-stack developer with the MERN
            stack.
            <br />
            <Arrow>&#10148;</Arrow> I&apos;m always learning, improving, and
            pushing myself to build better solutions every day.
            <br />
            <br />
            Let&apos;s create something meaningful together!
          </Description>

          <StatsContainer>
            <Stat>
              <StatNumber>25+</StatNumber>
              <StatText>Projects</StatText>
            </Stat>

            <Stat>
              <StatNumber>6+</StatNumber>
              <StatText>Courses Completed</StatText>
            </Stat>

            <Stat>
              <StatNumber>2+</StatNumber>
              <StatText>Internships</StatText>
            </Stat>
          </StatsContainer>
        </TextSection>
      </Content>
    </Container>
  );
};

export default About;

const Container = styled.section`
  background: ${({ theme }) => theme.aboutBackground};
  color: ${({ theme }) => theme.text};
  margin: 0;

  padding: 48px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
  transition: all 0.3s ease;

  @media (min-width: 768px) {
    display: flex;
    flex-direction: column;
    margin: 112px 80px 16px;
  }
`;

const Title = styled.h2`
  font-size: 2rem;
  font-weight: 700;

  @media (min-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Underline = styled.div`
  width: 140px;
  height: 2px;
  background: ${({ theme }) => theme.primary};
  margin-top: 12px;
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 32px;

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: flex-start;
    gap: 60px;
  }
`;

const Image = styled.img`
  width: 100%;
  max-width: 320px;
  border-radius: 12px;

  @media (min-width: 768px) {
    height: 320px;
    width: auto;
  }
`;

const TextSection = styled.div`
  flex: 1;
  margin-top: 30px;

  @media (min-width: 768px) {
    margin-top: 0;
  }
`;

const Heading = styled.h1`
  font-size: 2rem;
  color: ${({ theme }) => theme.primary};
  font-weight: bold;

  @media (min-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Description = styled.p`
  margin-top: 16px;
  line-height: 1.8;
  font-size: 0.95rem;
  color: ${({ theme }) => theme.text};

  @media (min-width: 768px) {
    font-size: 1rem;
  }
`;

const Arrow = styled.span`
  color: ${({ theme }) => theme.primary};
  font-weight: bold;
`;

const StatsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 40px;
  margin-top: 32px;
`;

const Stat = styled.div`
  text-align: center;
`;

const StatNumber = styled.h3`
  font-size: 2rem;
  color: ${({ theme }) => theme.primary};
  font-weight: bold;

  @media (min-width: 768px) {
    font-size: 2.5rem;
  }
`;

const StatText = styled.p`
  margin-top: 6px;
  font-size: 1rem;
  color: ${({ theme }) => theme.text};
`;
