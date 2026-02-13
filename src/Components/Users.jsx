import React, { useEffect, useState, useContext } from 'react';
import ModeContext from '../context/modeContext';
import './Users.css';

const Users = () => {
  const ctx = useContext(ModeContext);
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_URL = "http://localhost:3000/Users";

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(""); 
      
      const response = await fetch(API_URL);
      
      if (!response.ok) {
        throw new Error(`Server responded with status: ${response.status}`);
      }

      const data = await response.json();
      setUserData(data);
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Failed to connect to the server. Please ensure 'npx json-server' is running on port 3000.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`users-page ${ctx.mode === 'dark' ? 'users-dark' : 'users-light'}`}>
      <h2 className="title">Manage Users</h2>
      
      {loading && <p style={{ textAlign: "center", padding: "20px" }}>Loading users...</p>}
      
      {error && (
        <div className="error-container">
          <p>{error}</p>
          <button className="retry-btn" onClick={fetchUsers}>Retry Connection</button>
        </div>
      )}

      {!loading && !error && (
        <div className="table-container">
          <table className="user-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Mobile Number</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {userData.length > 0 ? (
                userData.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.mobileNum}</td>
                    <td>
                      <span className={`role-badge ${user.role?.toLowerCase()}`}>
                        {user.role}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" style={{ textAlign: "center" }}>No users found in database</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Users;