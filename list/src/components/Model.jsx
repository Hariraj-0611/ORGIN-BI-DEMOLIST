import { useState, useEffect } from "react";
import Button from "./Button";

const Model = ({ onClose, onSave, editUser }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (editUser) {
      setName(editUser.name);
      setEmail(editUser.email);
    }
  }, [editUser]);

  const handleSubmit = () => {
    if (!name || !email) return;

    if (editUser) {
      onSave({ id: editUser.id, name, email });
    } else {
      onSave({ name, email });
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
      <div className="bg-white p-6 rounded w-96">
        <h2 className="text-xl font-bold mb-4">
          {editUser ? "Edit User" : "Add User"}
        </h2>

        <input
          type="text"
          className="w-full border p-2 mb-3"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          className="w-full border p-2 mb-3"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="flex justify-end gap-2">
          <Button text="Cancel" onClick={onClose} />
          <Button
            text={editUser ? "Update" : "Save"}
            onClick={handleSubmit}
          />
        </div>
      </div>
    </div>
  );
};

export default Model;