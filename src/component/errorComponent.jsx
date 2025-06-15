import React from "react";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.glow}></div>

        <div style={styles.emoji}>🚧</div>

        <h1 style={styles.title}>404 - Page Not Found</h1>
        <p style={styles.subtitle}>
          Oops! Looks like you took a wrong turn on GradLink.
        </p>

        <button
          style={styles.button}
          onClick={() => navigate("/studentHome/home")}
        >
          ⬅ Back to Home
        </button>
      </div>

      <style>
        {`
          @keyframes floatIn {
            0% {
              transform: translateY(50px);
              opacity: 0;
            }
            100% {
              transform: translateY(0);
              opacity: 1;
            }
          }

          @keyframes pulseBorder {
            0% {
              box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.4);
            }
            70% {
              box-shadow: 0 0 0 15px rgba(99, 102, 241, 0);
            }
            100% {
              box-shadow: 0 0 0 0 rgba(99, 102, 241, 0);
            }
          }

          body {
            margin: 0;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          }
        `}
      </style>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    background: "linear-gradient(135deg, #eef2ff, #c7d2fe)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "2rem",
    overflow: "hidden",
  },
  card: {
    position: "relative",
    background: "rgba(255, 255, 255, 0.15)",
    backdropFilter: "blur(12px)",
    border: "3px solid #6366f1",
    borderRadius: "20px",
    padding: "3rem",
    textAlign: "center",
    width: "100%",
    maxWidth: "500px",
    animation: "floatIn 1.2s ease-out",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.2)",
    zIndex: 10,
  },
  emoji: {
    fontSize: "80px",
    animation: "pulseBorder 2.5s infinite",
  },
  title: {
    fontSize: "2.5rem",
    color: "#1e1b4b",
    marginTop: "1rem",
    marginBottom: "1rem",
    fontWeight: "700",
  },
  subtitle: {
    fontSize: "1.2rem",
    color: "#4b5563",
    marginBottom: "2rem",
    lineHeight: "1.5",
  },
  button: {
    backgroundColor: "#6366f1",
    border: "none",
    padding: "0.8rem 1.8rem",
    fontSize: "1rem",
    color: "#fff",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "background-color 0.3s ease, transform 0.2s ease",
  },
  glow: {
    content: '""',
    position: "absolute",
    top: "-20px",
    right: "-20px",
    bottom: "-20px",
    left: "-20px",
    borderRadius: "30px",
    background: "radial-gradient(circle, rgba(99,102,241,0.4) 0%, transparent 70%)",
    zIndex: -1,
    animation: "pulseBorder 3s infinite",
  },
};
