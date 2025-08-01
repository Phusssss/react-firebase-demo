import React, { useEffect, useState } from "react";
import UserForm from "../components/UserForm";
import UserList from "../components/UserList";
import { getAllUsers, addUser } from "../services/userService";

const UserContainer = () => {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    const data = await getAllUsers();
    setUsers(data);
  };

  const handleAdd = async (name) => {
    await addUser(name);
    loadUsers();
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <>
      <UserForm onAdd={handleAdd} />
      <UserList users={users} />
    </>
  );
};

export default UserContainer;
