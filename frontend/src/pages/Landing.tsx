import type { CSSProperties } from "react"
import { Link } from "react-router-dom"

export default function Landing() {
  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.badge}>AI fitness coaching</div>
        <h1 style={styles.title}>AI Gym Tutor</h1>
        <p style={styles.subtitle}>
          Train smarter with personalized workouts, nutrition guidance, and daily coaching powered by AI.
        </p>

        <div style={styles.buttons}>
          <Link to="/signup" style={styles.link}>
            <button style={styles.primary}>Start Free</button>
          </Link>
          <Link to="/login" style={styles.link}>
            <button style={styles.secondary}>Login</button>
          </Link>
        </div>

        <div style={styles.features}>
          <span style={styles.feature}>Smart plans</span>
          <span style={styles.feature}>Nutrition insight</span>
          <span style={styles.feature}>Progress tracking</span>
        </div>
      </div>
    </div>
  )
}

const styles: Record<string, CSSProperties> = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px",
    background: "linear-gradient(135deg, #f0f9ff 0%, #eef2ff 45%, #ecfeff 100%)",
    fontFamily: "Inter, sans-serif",
  },
  card: {
    width: "100%",
    maxWidth: "760px",
    background: "rgba(255,255,255,0.88)",
    backdropFilter: "blur(16px)",
    border: "1px solid rgba(255,255,255,0.6)",
    borderRadius: "28px",
    boxShadow: "0 20px 45px rgba(15, 23, 42, 0.08)",
    padding: "48px 40px",
    textAlign: "center",
  },
  badge: {
    display: "inline-block",
    padding: "8px 12px",
    borderRadius: "999px",
    background: "#dbeafe",
    color: "#2563eb",
    fontSize: "13px",
    fontWeight: 700,
    letterSpacing: "0.04em",
    textTransform: "uppercase",
    marginBottom: "16px",
  },
  title: {
    fontSize: "52px",
    fontWeight: 800,
    color: "#0f172a",
    margin: "0 0 10px",
  },
  subtitle: {
    fontSize: "18px",
    color: "#475569",
    margin: "0 auto 24px",
    maxWidth: "560px",
    lineHeight: 1.6,
  },
  buttons: {
    display: "flex",
    justifyContent: "center",
    gap: "12px",
    flexWrap: "wrap",
  },
  link: {
    textDecoration: "none",
  },
  primary: {
    padding: "12px 22px",
    borderRadius: "999px",
    border: "none",
    background: "linear-gradient(90deg, #2563eb, #06b6d4)",
    color: "white",
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: "0 12px 24px rgba(37, 99, 235, 0.2)",
  },
  secondary: {
    padding: "12px 22px",
    borderRadius: "999px",
    border: "1px solid #cbd5e1",
    background: "white",
    color: "#0f172a",
    fontWeight: 700,
    cursor: "pointer",
  },
  features: {
    marginTop: "24px",
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    flexWrap: "wrap",
  },
  feature: {
    padding: "8px 12px",
    background: "rgba(255,255,255,0.85)",
    borderRadius: "999px",
    color: "#334155",
    fontSize: "14px",
    border: "1px solid #e2e8f0",
  },
}

