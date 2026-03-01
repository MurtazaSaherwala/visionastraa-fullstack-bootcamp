import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";

function Dashboard() {

  const { user, token, logout } = useContext(AuthContext);
  const [data, setData] = useState("");

  useEffect(() => {
    const fetchProtectedData = async () => {

      try {
        const response = await fetch("http://localhost:5000/dashboard", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (response.status === 401) {
          logout();
          return;
        }

        const result = await response.json();
        setData(result.message);

      } catch (error) {
        console.error(error);
      }
    };

    fetchProtectedData();
  }, [token, logout]);

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Welcome {user?.email}</p>
      <p>{data}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;