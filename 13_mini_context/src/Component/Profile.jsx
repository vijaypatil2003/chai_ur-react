import React, { useContext } from "react";
import UserContext from "../Context/UserContext";

export default function Profile() {
  // ✅ use useContext
  const { user } = useContext(UserContext);

  if (!user) return <div>Please Login..</div>;
  return <div>Welcome {user.username}</div>;
}
