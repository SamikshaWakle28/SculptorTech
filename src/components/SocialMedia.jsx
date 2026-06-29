import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faLinkedin,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import styled from "styled-components";

const SocialContainer = styled.div`
  position: fixed;
  right: 1px;
  top: 78%;
  transform: translateY(-50%);

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  z-index: 1000;

  /* Mobile adjustments (NO position change) */
  @media (max-width: 768px) {
    top: 78%;
    gap: 3px;
  }
`;

const SocialIconLink = styled.a`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  background: #333;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-3px);
  }

  /* Mobile friendly touch size */
  @media (max-width: 768px) {
    width: 20px;
    height: 20px;
  }

  svg {
    font-size: 20px;

    @media (max-width: 768px) {
      font-size: 13px;
    }
  }

  /* Facebook */
  &:nth-child(1) {
    background: #3b5998;
    &:hover {
      background: white;
      color: #3b5998;
      border: 1px solid #3b5998;
    }
  }

  /* LinkedIn */
  &:nth-child(2) {
    background: #0077b5;
    &:hover {
      background: white;
      color: #0077b5;
      border: 1px solid #0077b5;
    }
  }

  /* Instagram */
  &:nth-child(3) {
    background: #e1306c;
    &:hover {
      background: white;
      color: #e1306c;
      border: 1px solid #e1306c;
    }
  }

  /* WhatsApp */
  &:nth-child(4) {
    background: #25d366;
    &:hover {
      background: white;
      color: #25d366;
      border: 1px solid #25d366;
    }
  }
`;

const SocialIcons = () => {
  return (
    <SocialContainer>
      <SocialIconLink
        href="https://www.facebook.com/people/SclptorTech-Pvt-Ltd/61572365646968/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FontAwesomeIcon icon={faFacebook} />
      </SocialIconLink>

      <SocialIconLink
        href="https://www.linkedin.com/company/sculptortech-pvt-ltd/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FontAwesomeIcon icon={faLinkedin} />
      </SocialIconLink>

      <SocialIconLink
        href="https://www.instagram.com/sculptor_tech?igsh=NmpuazAzb24xNTlw"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FontAwesomeIcon icon={faInstagram} />
      </SocialIconLink>

      <SocialIconLink
        href="https://api.whatsapp.com/send/?phone=918668584275&text=Hi%2C+I%27m+interested+in+your+services%21&type=phone_number&app_absent=0"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FontAwesomeIcon icon={faWhatsapp} />
      </SocialIconLink>
    </SocialContainer>
  );
};

export default SocialIcons;