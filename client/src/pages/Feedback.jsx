import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Star, LogOut, MessageSquare } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";

const Feedback = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [course, setCourse] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (rating === 0) {
      setError("Please select a star rating.");
      return;
    }

    setLoading(true);

    try {
      const response = await API.post("/feedback", {
        course,
        rating,
        comment
      });

      setMessage(response.data.message || "Feedback submitted successfully!");
      setCourse("");
      setRating(0);
      setComment("");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to submit feedback.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="feedback-page">
      <header className="feedback-navbar">
        <div className="brand">
          <MessageSquare size={24} />
          <span>FeedbackHub</span>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={17} />
          Logout
        </button>
      </header>

      <main className="feedback-content">
        <div className="welcome-section">
          <p className="eyebrow">STUDENT PORTAL</p>
          <h1>Hello, {user?.name || "Student"}!</h1>
          <p>Share your learning experience and help us improve.</p>
        </div>

        <section className="feedback-card">
          <h2>Submit Your Feedback</h2>
          <p className="card-subtitle">
            Your feedback helps us make every course better.
          </p>

          {error && <div className="error-message">{error}</div>}
          {message && <div className="success-message">{message}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Select Course</label>
              <select
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                required
              >
                <option value="">Choose a course</option>
                <option value="Computer Networks">Computer Networks</option>
                <option value="Operating Systems">Operating Systems</option>
                <option value="Data Structures">Data Structures</option>
                <option value="Cyber Security">Cyber Security</option>
                <option value="Database Management Systems">
                  Database Management Systems
                </option>
              </select>
            </div>

            <div className="form-group">
              <label>Rate Your Experience</label>

              <div className="star-rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={`star-btn ${star <= rating ? "active" : ""}`}
                    onClick={() => setRating(star)}
                    aria-label={`Rate ${star} out of 5`}
                  >
                    <Star
                      size={30}
                      fill={star <= rating ? "currentColor" : "none"}
                    />
                  </button>
                ))}
              </div>

              <p className="rating-text">
                {rating === 0
                  ? "Select a rating"
                  : `${rating} out of 5 stars`}
              </p>
            </div>

            <div className="form-group">
              <label>Comments</label>
              <textarea
                rows="5"
                placeholder="Tell us about your learning experience..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="primary-btn"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Feedback"}
            </button>
          </form>
        </section>
      </main>
    </div>
  );
};

export default Feedback;