import { useNavigate } from "react-router-dom";
import "./UserTable.css";

const UserTable = ({ users, onSort, sortConfig }) => {
  const navigate = useNavigate();
  const getArrow = (key) => {
    if (!sortConfig || sortConfig.key !== key) return "";
    return sortConfig.direction === "asc" ? " ▲" : " ▼";
    };

  return (
    <>
    <table className="table">
      <thead>
        <tr>
          {/* <th>Name</th> */}
          {/* <th onClick={() => onSort("name")}>Name</th> */}
          {/* <th>Email</th> */}
          {/* <th>Phone</th> */}
          {/* <th>Company</th> */}
          {/* <th onClick={() => onSort("company")}>Company</th> */}
            <th onClick={() => onSort("name")} style={{ cursor: "pointer" }}>
                Name {getArrow("name")}
            </th>
            <th>Email</th>
            <th>Phone</th>
            <th onClick={() => onSort("company")} style={{ cursor: "pointer" }}>
                Company {getArrow("company")}
            </th>
            <th>Action</th>
        </tr>
      </thead>

      {/* <tbody>
        {users.map((user) => (
          <tr key={user.id} onClick={() => navigate(`/user/${user.id}`)}>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>{user.phone}</td>
            <td>{user.company.name}</td>
          </tr>
        ))}
      </tbody> */}

      <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td className="name">{user.name}</td>
              <td className="email">{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.company.name}</td>
              <td>
                <button
                  className="btn"
                  onClick={() => navigate(`/user/${user.id}`)}
                >
                  View Details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
    </table>

    <div className="footer">
        Showing {users.length} users
      </div>
    </>
  );
};

export default UserTable;