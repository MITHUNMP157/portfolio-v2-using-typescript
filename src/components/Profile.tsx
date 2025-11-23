import React from "react";
import "./Profile.css";
import { ProfileProps } from "../PropsTypes";
import avatar from "../images/avatar.jpg";

const Profile: React.FC<ProfileProps> = ({ name, role, tagline }) => {
  return (
    <div>
      <section className="profile-section">
        <div className="profile-container">
          <img src={avatar} alt="avatar" className="profile-photo" />
        </div>
        <div className="profile-info">
          <h1>{name}</h1>
          <h2>{role}</h2>
          <p className="tagline">
            {tagline ||
              "Turning ideas into code with precision and creativity."}
          </p>
        </div>
      </section>
    </div>
  );
};

export default Profile;
