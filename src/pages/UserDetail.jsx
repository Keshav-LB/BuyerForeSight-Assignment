import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchUsers } from "../services/api";
import "./UserDetail.css";

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const users = await fetchUsers();
    setUser(users.find((u) => u.id === Number(id)));
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="container">
      <button onClick={() => navigate("/")}>← Back to Directory</button>

      <div className="detail-grid">
        <div className="card">
          <h2>{user.name}</h2>
          <p>@{user.username}</p>

          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Website:</strong> {user.website}</p>

          <p><strong>Address:</strong></p>
          <p>
            {user.address.street}, {user.address.city}
          </p>
        </div>

        <div className="card">
          <h3>Company</h3>
          <p><strong>Name:</strong> {user.company.name}</p>
          <p><strong>Tagline:</strong> {user.company.catchPhrase}</p>
          <p><strong>Business:</strong> {user.company.bs}</p>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;