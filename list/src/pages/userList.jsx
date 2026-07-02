import { useState } from "react";
import Table from "../components/Table";
import Model from "../components/Model";
import Button from "../components/Button";

const UserList = () => {
  const [users, setUsers] = useState([
    
  ]);

  const [open, setOpen] = useState(false);
  const [editUser, setEditUser] = useState(null);

  const addUser = (user) => {
    setUsers([...users, { ...user, id: users.length + 1 }]);
  };

  const deleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  const updateUser = (updatedUser) => {
    setUsers(
      users.map((user) =>
        user.id === updatedUser.id ? updatedUser : user
      )
    );
    setEditUser(null);
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">User List</h1>

      <div className="flex justify-end mb-4">
        <Button text="Add User" onClick={() => setOpen(true)} />
      </div>

      <Table
        users={users}
        onDelete={deleteUser}
        onEdit={(user) => {
          setEditUser(user);
          setOpen(true);
        }}
      />

      {open && (
        <Model
          onClose={() => {
            setOpen(false);
            setEditUser(null);
          }}
          onSave={editUser ? updateUser : addUser}
          editUser={editUser}
        />
      )}
    </div>
  );
};

export default UserList;