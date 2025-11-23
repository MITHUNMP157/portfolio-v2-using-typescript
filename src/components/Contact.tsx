import React from "react";
import { ContactProps } from "../PropsTypes";

const Contact: React.FC<ContactProps> = ({ email, linkedIn }) => {
  return (
    <div>
      <section className="portfolio-section contact-section">
        <h2>Contact</h2>
        <p style={{ textAlign: "center" }}>
          Email: {email} | LinkedIn: {linkedIn}
        </p>
      </section>
    </div>
  );
};

export default Contact;
