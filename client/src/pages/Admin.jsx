import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MessageSquare,
  Users,
  Star,
  LogOut,
  LayoutDashboard
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import API from "../services/api";

const Admin = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        const response = await API.get("/feedback");
        setFeedbacks(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load feedback."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchFeedback();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const averageRating = feedbacks.length
    ? (
        feedbacks.reduce((total, item) => total + item.rating, 0) /
        feedbacks.length
      ).toFixed(1)
    : "0.0";

  const uniqueStudents = new Set(
    feedbacks.map((item) => item.studentId?._id).filter(Boolean)
  ).size;

  return (
    <div className="admin-page">
      <header className="admin-navbar">
        <div className="brand">
          <MessageSquare size={24} />
          <span>FeedbackHub</span>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={17} />
          Logout
        </button>
      </header>

      <main className="admin-content">
        <div className="admin-heading">
          <div>
            <p className="eyebrow">ADMINISTRATION</p>
            <h1>Admin Dashboard</h1>
            <p>Welcome, {user?.name || "Admin"}. Here's your feedback overview.</p>
          </div>
          <LayoutDashboard size={34} color="#4f46e5" />
        </div>

        {error && <div className="error-message">{error}</div>}

        <section className="stats-grid">
          <div className="admin-stat-card">
            <div className="stat-icon purple">
              <MessageSquare />
            </div>
            <div>
              <p>Total Feedback</p>
              <h2>{feedbacks.length}</h2>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="stat-icon orange">
              <Star />
            </div>
            <div>
              <p>Average Rating</p>
              <h2>{averageRating} / 5</h2>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="stat-icon blue">
              <Users />
            </div>
            <div>
              <p>Students</p>
              <h2>{uniqueStudents}</h2>
            </div>
          </div>
        </section>

        <section className="admin-table-card">
          <div className="table-heading">
            <div>
              <h2>Student Feedback</h2>
              <p>Review feedback submitted by students.</p>
            </div>
          </div>

          {loading ? (
            <p className="table-message">Loading feedback...</p>
          ) : error ? (
            <p className="table-message">Feedback could not be loaded.</p>
          ) : feedbacks.length === 0 ? (
            <p className="table-message">No feedback submitted yet.</p>
          ) : (
            <div className="table-wrapper">
              <table className="feedback-table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Course</th>
                    <th>Rating</th>
                    <th>Comments</th>
                    <th>Date</th>
                  </tr>
                </thead>

                <tbody>
                  {feedbacks.map((item) => (
                    <tr key={item._id}>
                      <td>
                        <strong>
                          {item.studentId?.name || "Unknown"}
                        </strong>
                        <small>
                          {item.studentId?.email || "No email"}
                        </small>
                      </td>

                      <td>{item.course}</td>

                      <td>
                        <span className="rating-badge">
                          <Star size={14} fill="currentColor" />
                          {item.rating}/5
                        </span>
                      </td>

                      <td className="comment-cell">{item.comment}</td>

                      <td>
                        {new Date(item.date).toLocaleDateString("en-IN")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default Admin;