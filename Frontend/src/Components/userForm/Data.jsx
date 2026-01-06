import axios from "axios";
import React, { useEffect, useState } from "react";

const Data = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await axios.get("http://localhost:3000/user/all");
        setUsers(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  if (loading) return <h2>Loading...</h2>

  return (
    <>
  <div>
      <h2>User List</h2>

      {users.length === 0 ? (
        <p>No users found</p>
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user._id}>
              <strong>Username:</strong> {user.username}
              <br />
              <strong>Password:</strong> {user.password}
              <br /> <br />
            </li>
          ))}
        </ul>
      )}
    </div>
  </>
  )
};

export default Data;
