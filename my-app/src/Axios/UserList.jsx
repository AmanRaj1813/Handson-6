import React, { useState, useEffect } from "react";
import axios from "axios";
import "./UserList.css";

function UserList() {
  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      );
      setUsers(response.data);
    } catch (err) {
      setError(err.message || "Unexpected Error");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchUsers();
  }, []);
  const handleRefresh = () => {
    fetchUsers();
  };
  return (
    <>
      <div className="user-list-container">
        <h2>User List</h2>
        <button
          onClick={handleRefresh}
          className="refresh-button"
          disabled={loading}
        >
          {loading ? "Refreshing..." : "Refresh"}
        </button>
        {error && <div className="error-message">Error: {error}</div>}{" "}
        {loading ? (
          <div className="loading-message">Loading...</div>
        ) : (
          <ul className="user-list">
            {users.length > 0 ? (
              users.map((user) => (
                <li key={user.id} className="user-item">
                  <div className="user-name">{user.name}</div>
                  <div className="user-email">{user.email}</div>
                </li>
              ))
            ) : (
              <li className="no-users">No users found</li>
            )}
          </ul>
        )}
      </div>
    </>
  );
}
export default UserList;
