import React, { useState } from "react";

export default function FeedbackForm() {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [rating, setRating] = useState("");
  const [comments, setComments] = useState("");
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !course || !rating || !comments || !file) {
      setMessage("⚠️ Please fill all fields and upload a file.");
      return;
    }

    setMessage("✔️ Feedback submitted successfully!");

    console.log("Name:", name);
    console.log("Course:", course);
    console.log("Rating:", rating);
    console.log("Comments:", comments);
    console.log("Uploaded File:", file.name);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #74ebd5, #acb6e5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: "380px",
          background: "white",
          padding: "25px",
          borderRadius: "15px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
          fontFamily: "Arial",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "20px",
            fontWeight: "bold",
            color: "#333",
          }}
        >
          Student Feedback Form
        </h2>

        <label className="label">Name</label>
        <input
          type="text"
          className="input"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label className="label">Course</label>
        <input
          type="text"
          className="input"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />

        <label className="label">Rating (1–5)</label>
        <select
          className="input"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        >
          <option value="">Select rating</option>
          <option value="1">⭐ 1</option>
          <option value="2">⭐⭐ 2</option>
          <option value="3">⭐⭐⭐ 3</option>
          <option value="4">⭐⭐⭐⭐ 4</option>
          <option value="5">⭐⭐⭐⭐⭐ 5</option>
        </select>

        <label className="label">Comments</label>
        <textarea
          className="input"
          style={{ height: "70px" }}
          value={comments}
          onChange={(e) => setComments(e.target.value)}
        />

        <label className="label">Upload File</label>
        <input
          type="file"
          className="input"
          style={{ padding: "7px" }}
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#4a6cf7",
            border: "none",
            color: "white",
            fontWeight: "bold",
            borderRadius: "8px",
            cursor: "pointer",
            marginTop: "15px",
            transition: "0.3s",
          }}
        >
          Submit
        </button>

        {message && (
          <p
            style={{
              marginTop: "15px",
              textAlign: "center",
              fontWeight: "bold",
              color: message.includes("success") ? "green" : "red",
            }}
          >
            {message}
          </p>
        )}
      </form>
    </div>
  );
}
