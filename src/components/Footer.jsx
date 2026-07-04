import styled from "styled-components";
import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { CiLinkedin } from "react-icons/ci";
import { FaGithub } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";

const Footer = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        },
      )
      .then(
        () => {
          alert("Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          alert(`Failed to send message: ${error.text}`);
          form.current.reset();
        },
      );
  };

  return (
    <>
      <Container id="Contact">
        <Form ref={form} onSubmit={sendEmail}>
          <Input
            type="text"
            name="user_name"
            placeholder="Your Name"
            autoComplete="off"
            required
          />

          <Input
            type="email"
            name="user_email"
            placeholder="Your Email"
            autoComplete="off"
            required
          />

          <TextArea
            name="message"
            rows={5}
            placeholder="How can I help you?"
            autoComplete="off"
            required
          />

          <SubmitButton type="submit" value="Get In Touch" />
        </Form>

        <ContactInfo>
          <Heading>Connect with me</Heading>

          <List>
            <li>
              <strong>You can reach me via email at:</strong>
            </li>

            <ListItem>
              <MdOutlineEmail />
              yousuflaghari786@gmail.com
            </ListItem>
          </List>

          <SocialLinks>
            <SocialButton
              href="https://www.linkedin.com/in/myousaf786"
              target="_blank"
              rel="noopener noreferrer"
            >
              <CiLinkedin size={22} />
              Linkedin
            </SocialButton>

            <SocialButton
              href="https://github.com/yousuflaghari"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub size={20} />
              Github
            </SocialButton>
          </SocialLinks>
        </ContactInfo>
      </Container>

      <FooterBottom>
        <Copyright>
          &copy; {new Date().getFullYear()} Yousuf Laghari ♥ | All rights
          reserved.
        </Copyright>
      </FooterBottom>
    </>
  );
};

export default Footer;

const Container = styled.section`
  margin: 20px;
  border-radius: 15px;
  background: #64748b;
  color: white;
  padding: 40px;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 60px;

  @media (min-width: 768px) {
    padding: 60px;
  }
`;

const Form = styled.form`
  width: 100%;
  max-width: 700px;

  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const Input = styled.input`
  width: 100%;
  padding: 14px 18px;
  border-radius: 10px;
  border: 1px solid #334155;
  background: #0f172a;
  color: white;
  font-size: 15px;
  outline: none;
  transition: 0.3s;

  &:focus {
    border-color: #465697;
    box-shadow: 0 0 0 2px #465697;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 14px 18px;
  border-radius: 10px;
  border: 1px solid #334155;
  background: #0f172a;
  color: white;
  font-size: 15px;
  resize: none;
  outline: none;
  transition: 0.3s;

  &:focus {
    border-color: #465697;
    box-shadow: 0 0 0 2px #465697;
  }
`;

const SubmitButton = styled.input`
  width: 220px;
  height: 45px;
  margin: 20px auto 0;

  border: none;
  border-radius: 40px;

  background: #465697;
  color: white;

  font-size: 16px;
  font-weight: 600;

  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background: #35447a;
    transform: scale(1.05);
  }
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

const Heading = styled.h2`
  font-size: 34px;
  font-weight: bold;
`;

const List = styled.ul`
  margin-top: 25px;
  list-style: none;
  padding: 0;
`;

const ListItem = styled.li`
  margin-top: 10px;
  display: flex;
  align-items: center;
  gap: 8px;
  color: #d1d5db;
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 20px;
  margin-top: 30px;
  flex-wrap: wrap;
  justify-content: center;
`;

const SocialButton = styled.a`
  display: flex;
  align-items: center;
  gap: 8px;

  padding: 10px 20px;

  text-decoration: none;

  color: white;
  border-top: 2px solid white;
  border-bottom: 2px solid white;

  border-radius: 10px;

  transition: 0.3s;

  &:hover {
    background: white;
    color: #202741;
  }
`;

const FooterBottom = styled.footer`
  background: #a4aac5;
  color: #171d32;

  text-align: center;
  padding: 18px;

  font-size: 13px;
`;

const Copyright = styled.p`
  transition: 0.3s;

  &:hover {
    color: #555;
  }
`;
