import TextChange from "../components/TextChange";
import { BiDownload } from "react-icons/bi";
import { LuContact } from "react-icons/lu";
import styled from "styled-components";

const Home = () => {
  return (
    <Container id="Home">
      <Content>
        <Title>
          <TextChange />
        </Title>

        <Description>
          A passionate Web Developer from Pakistan. Feel free to reach out, I'd
          love to connect and build something amazing together!
        </Description>

        <ButtonContainer>
          <a
            href="Sehar_Tahir_Resume.pdf"
            download="Sehar_Tahir_Resume.pdf"
            style={{ width: "100%" }}
          >
            <ResumeButton>
              My Resume <BiDownload />
            </ResumeButton>
          </a>

          <a href="#Contact" style={{ width: "100%" }}>
            <ContactButton>
              Contact Me <LuContact />
            </ContactButton>
          </a>
        </ButtonContainer>
      </Content>
    </Container>
  );
};

export default Home;

const Container = styled.section`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: flex-start;

  padding: 40px;
  margin-top: 80px;

  background: white;
  color: black;

  transition: 0.3s;

  @media (min-width: 768px) {
    padding: 80px;
    margin-bottom: 50px;
  }
`;

const Content = styled.div`
  width: 100%;

  @media (min-width: 768px) {
    width: 50%;
    padding-top: 40px;
    margin-top: 40px;
  }
`;

const Title = styled.h1`
  font-size: 32px;
  font-weight: bold;
  line-height: 1.3;
  letter-spacing: -1px;

  @media (min-width: 768px) {
    font-size: 64px;
  }
`;

const Description = styled.p`
  margin-top: 15px;

  color: #8991b0;

  font-size: 15px;
  line-height: 1.7;

  @media (min-width: 768px) {
    font-size: 20px;
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  margin-top: 30px;

  width: 100%;
`;

const ResumeButton = styled.button`
  width: 100%;
  background: #465697;
  color: white;

  border: none;
  border-radius: 30px;

  padding: 14px;

  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;

  font-size: 18px;
  font-weight: 600;

  cursor: pointer;

  transition: 0.3s;

  &:hover {
    opacity: 0.85;
    transform: scale(1.05);
  }
`;

const ContactButton = styled.button`
  width: 100%;
  margin-top: 20px;

  background: white;
  color: #465697;

  border-top: 2px solid #465697;
  border-bottom: 2px solid #465697;
  border-left: none;
  border-right: none;

  border-radius: 30px;

  padding: 14px;

  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;

  font-size: 18px;
  font-weight: 600;

  cursor: pointer;

  transition: 0.3s;

  &:hover {
    opacity: 0.85;
    transform: scale(1.05);
  }
`;
