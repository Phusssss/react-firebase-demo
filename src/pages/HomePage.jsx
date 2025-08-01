import React from "react";
import UserContainer from "../containers/UserContainer";

const HomePage = () => {
  return (
    <div style={{ padding: 20 }}>
      <h2>Trang chủ người dùng</h2>
      <UserContainer />
    </div>
  );
};

export default HomePage;
