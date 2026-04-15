import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";

const FeedbackPage = () => {
  const [feedbackType, setFeedbackType] = useState("feedback");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(0);
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        "http://localhost:5000/api/user/feedbacks",
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      if (response.data.success) {
        setFeedbacks(response.data.data);
      }
    } catch (error) {
      console.error("Failed to fetch feedbacks");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        "http://localhost:5000/api/user/feedback",
        {
          type: feedbackType,
          subject,
          message,
          rating: feedbackType === "feedback" ? rating : null,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      if (response.data.success) {
        toast.success(
          `${feedbackType === "feedback" ? "Feedback" : "Complaint"} submitted successfully!`,
        );
        setSubject("");
        setMessage("");
        setRating(0);
        fetchFeedbacks();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Submission failed");
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "resolved":
        return <span className="status resolved">Resolved ✓</span>;
      case "pending":
        return <span className="status pending">Pending ⏳</span>;
      default:
        return <span className="status rejected">Rejected ✗</span>;
    }
  };

  return (
    <div className="feedback-page">
      <div className="feedback-header">
        <h1>
          <i className="fas fa-comment-dots"></i>{" "}
          {feedbackType === "feedback"
            ? "Share Your Feedback"
            : "Register Complaint"}
        </h1>
        <div className="feedback-toggle">
          <button
            className={feedbackType === "feedback" ? "active" : ""}
            onClick={() => setFeedbackType("feedback")}
          >
            <i className="fas fa-star"></i> Feedback
          </button>
          <button
            className={feedbackType === "complaint" ? "active" : ""}
            onClick={() => setFeedbackType("complaint")}
          >
            <i className="fas fa-exclamation-triangle"></i> Complaint
          </button>
        </div>
      </div>

      <form className="feedback-form" onSubmit={handleSubmit}>
        {feedbackType === "feedback" && (
          <div className="rating-section">
            <label>Your Rating:</label>
            <div className="stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <i
                  key={star}
                  className={`fas fa-star ${star <= rating ? "active" : ""}`}
                  onClick={() => setRating(star)}
                ></i>
              ))}
            </div>
          </div>
        )}

        <div className="form-group">
          <label>Subject:</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Message:</label>
          <textarea
            rows="5"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          ></textarea>
        </div>

        <button type="submit" className="btn-primary">
          <i className="fas fa-paper-plane"></i> Submit{" "}
          {feedbackType === "feedback" ? "Feedback" : "Complaint"}
        </button>
      </form>

      <div className="previous-feedback">
        <h3>Previous Submissions</h3>
        {loading ? (
          <p>Loading...</p>
        ) : feedbacks.length === 0 ? (
          <p className="no-data">No submissions yet</p>
        ) : (
          <div className="feedback-list">
            {feedbacks.map((fb) => (
              <div className="feedback-item" key={fb._id}>
                <div className="feedback-header-row">
                  <span className={`type ${fb.type}`}>
                    {fb.type === "feedback" ? "Feedback" : "Complaint"}
                  </span>
                  <span className="date">
                    {new Date(fb.createdAt).toLocaleDateString()}
                  </span>
                  {getStatusBadge(fb.status)}
                </div>
                <h4>{fb.subject}</h4>
                <p>{fb.message}</p>
                {fb.rating && (
                  <div className="rating">
                    {"★".repeat(fb.rating)}
                    {"☆".repeat(5 - fb.rating)}
                  </div>
                )}
                {fb.adminResponse && (
                  <div className="admin-response">
                    <strong>Admin Response:</strong> {fb.adminResponse}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FeedbackPage;
