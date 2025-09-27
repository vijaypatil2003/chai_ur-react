import React, { useContext } from "react";
import UserContext from "../Context/UserContext";
import "./ProfileStyle.css"; // Assuming same style.css as login

export default function Profile() {
  const { user } = useContext(UserContext);

  if (!user) return <div className="profile-container">Please login</div>;

  return (
    <div className="profile-container">
      <h1>Welcome, {user.username}!</h1>
      <p>Your password is: {user.password}</p>
    </div>
  );
}
