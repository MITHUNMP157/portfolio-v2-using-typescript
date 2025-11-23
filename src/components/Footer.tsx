import React from "react";
import "./Footer.css";
import { FooterProps } from "../PropsTypes";

const Footer: React.FC<FooterProps> = ({ name }) => {
  return (
    <footer>
      <p>&copy; 2025 {name} | Built using TypeScript and React.</p>
    </footer>
  );
};

export default Footer;
