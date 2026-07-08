import PropTypes from "prop-types";
import styled from "styled-components";

const CertificateCard = ({ title, description, verifyUrl, platform }) => {
  return (
    <Card>
      <Title>{title}</Title>

      <Platform>{platform}</Platform>

      <Description>{description}</Description>

      {verifyUrl && (
        <VerifyButton
          href={verifyUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Verify Certificate
        </VerifyButton>
      )}
    </Card>
  );
};

CertificateCard.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  verifyUrl: PropTypes.string,
  platform: PropTypes.string.isRequired,
};

export default CertificateCard;

const Card = styled.div`
  width: 320px;
  background: ${({ theme }) => theme.cardBg};
  border: 2px solid ${({ theme }) => theme.primary};
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.25);
    transform: translateY(-4px);
  }

  @media (min-width: 768px) {
    width: 420px;
  }
`;

const Title = styled.h3`
  font-size: 1.125rem;
  font-weight: 700;
  color: ${({ theme }) => theme.primary};

  @media (min-width: 768px) {
    font-size: 1.25rem;
  }
`;

const Platform = styled.p`
  margin-top: 4px;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.platformText};

  @media (min-width: 768px) {
    font-size: 1rem;
  }
`;

const Description = styled.p`
  margin-top: 10px;
  font-size: 0.9rem;
  line-height: 1.7;
  color: ${({ theme }) => theme.descriptionText};
`;

const VerifyButton = styled.a`
  display: inline-block;
  margin-top: 16px;
  padding: 6px 12px;
  font-size: 0.9rem;
  font-weight: 500;
  color: ${({ theme }) => theme.buttonText};
  text-decoration: none;
  border-top: 2px solid ${({ theme }) => theme.primary};
  border-bottom: 2px solid ${({ theme }) => theme.primary};
  border-radius: 12px;
  transition: all 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.primary};
    color: #fff;
    transform: scale(1.05);
  }
`;
