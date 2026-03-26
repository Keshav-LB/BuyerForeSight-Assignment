import { useEffect, useState } from "react";
import { fetchUsers } from "../services/api";
import UserTable from "../components/UserTable";
import SearchBar from "../components/SearchBar";

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "asc",
    });

  useEffect(() => {
    loadUsers();
  }, []);

//   const loadUsers = async () => {
//     const data = await fetchUsers();
//     setUsers(data);
//   };

const loadUsers = async () => {
  const data = await fetchUsers();
  setUsers(data);
  setFiltered(data);
};

const handleSearch = (query) => {
  const result = users.filter(
    (u) =>
      u.name.toLowerCase().includes(query.toLowerCase()) ||
      u.email.toLowerCase().includes(query.toLowerCase())
  );
  setFiltered(result);
};

const handleSort = (key) => {
  let direction = "asc";

  // toggle direction
  if (sortConfig.key === key && sortConfig.direction === "asc") {
    direction = "desc";
  }

  const sorted = [...filtered].sort((a, b) => {
    const valA = key === "company" ? a.company.name : a[key];
    const valB = key === "company" ? b.company.name : b[key];

    return direction === "asc"
      ? valA.localeCompare(valB)
      : valB.localeCompare(valA);
  });

  setFiltered(sorted);
  setSortConfig({ key, direction });
};

  return (
    <div className="container">
      <h1>User Dashboard</h1>
      <p style={{ color: "gray" }}>Browse and manage users</p>

      {/* {users.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))} */}
      {/* <UserTable users={users} /> */}

      <SearchBar onSearch={handleSearch} />
      {/* <UserTable users={filtered} /> */}

      <div className="card">
        <UserTable users={filtered} onSort={handleSort} sortConfig={sortConfig} />
      </div>
    </div>
  );
};

export default Dashboard;