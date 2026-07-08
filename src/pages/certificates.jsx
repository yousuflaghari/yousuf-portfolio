import CertificateCard from "../components/certificatescard";
import styled from "styled-components";
const Certificates = () => {
  const certificates = [
    {
      title: "Introduction to Frontend Development",
      description:
        "Learned the fundamentals of frontend development, how websites work, and the role of HTML, CSS, and JavaScript in building user interfaces.",
      platform: "Coursera",
      url: "https://coursera.org/share/fe2304603f2afb466c842ef9507312a3",
    },
    {
      title: "Introduction to Backend Development",
      description:
        "Learned the fundamentals of backend development. Understand the backend architectures and how backend systems support frontend.",
      platform: "Coursera",
      url: "https://coursera.org/share/551dc4f9b12601c60d528ceb07099482",
    },
    {
      title: "Programming with JavaScript",
      description:
        "Developed a strong foundation in JavaScript including variables, functions, loops, DOM manipulation, and basic problem-solving.",
      platform: "Coursera",
      url: "https://coursera.org/share/386ed6838b7f848dccf56f1d38f1c90f",
    },
    {
      title: "HTML & CSS in Depth",
      description:
        "Gained hands-on experience in building responsive layouts, modern UI designs, and well-structured web pages using HTML and CSS.",
      platform: "Coursera",
      url: "https://coursera.org/share/461550edee84913994b8a0f00f17c8f8",
    },
    {
      title: "React Basics",
      description:
        "Learned core React concepts such as components, props, state, JSX, and building dynamic and reusable user interfaces.",
      platform: "Coursera",
      url: "https://coursera.org/share/398e5d08cf71e51957a287e3bb829bad",
    },
    {
      title: "Version Control",
      description:
        "Understood Git and GitHub workflows including repositories, commits, branches, and collaboration using version control systems.",
      platform: "Coursera",
      url: "https://coursera.org/share/2243ff530467314c05e05b708b740e64",
    },
  ];

  return (
    <Container id="Certifications">
      <Title>Certifications</Title>

      <Underline />

      <CardsContainer id="Certificates">
        {certificates.map((cert, index) => (
          <CertificateCard
            key={index}
            title={cert.title}
            platform={cert.platform}
            description={cert.description}
            verifyUrl={cert.url}
          />
        ))}
      </CardsContainer>
    </Container>
  );
};

export default Certificates;

const Container = styled.div`
  margin-top: 80px;
`;

const Title = styled.h2`
  text-align: center;
  font-size: 2rem;
  font-weight: bold;
  color: ${({ theme }) => theme.text};
  transition: all 0.3s ease;

  @media (min-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Underline = styled.div`
  width: 160px;
  height: 2px;
  margin: 12px auto 20px;
  background: ${({ theme }) => theme.primary};
`;

const CardsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 24px;
  margin-top: 40px;
  margin-bottom: 20px;
  padding: 0 16px;
`;
