import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyComplaints } from "../../services/api";

export default function Dashboard() {
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getMyComplaints();
        setComplaints(data);
      } catch (err) {
        setError(err.message);
        if (err.message === "Not authenticated") {
          navigate("/");
        }
      }
    };

    fetchData();
  }, [navigate]);

  return (
    <div>
      <h2>My Complaints</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {complaints.length === 0 && <p>No complaints found.</p>}

      <ul>
        {complaints.map((c) => (
          <li key={c.id}>
            <strong>{c.title}</strong> — {c.status}
          </li>
        ))}
      </ul>
    </div>
  );
}
