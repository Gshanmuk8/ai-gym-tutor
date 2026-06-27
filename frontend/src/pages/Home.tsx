import type { CSSProperties } from "react"
import { useAuth } from "../hooks/useAuth"
import { logout } from "../lib/auth"

export default function Home() {
  const { user, loading } = useAuth()

  if (loading) return <p className="screen-message">Loading...</p>

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.header}>
          <div>
            <p style={styles.eyebrow}>Today's focus</p>
            <h1 style={styles.title}>Welcome back, {user?.email?.split("@")[0] || "friend"}</h1>
          </div>
          <button style={styles.logout} onClick={logout}>Logout</button>
        </div>

        <div style={styles.grid}>
          <div style={styles.panel}>
            <h3 style={styles.panelTitle}>Today's Workout</h3>
            <p style={styles.panelText}>Your next session is ready and tailored to your current goals.</p>
            <button style={styles.primaryAction}>Start Workout</button>
          </div>
          <div style={styles.panel}>
            <h3 style={styles.panelTitle}>Calories</h3>
            <p style={styles.panelText}>Daily targets will appear here as your profile is completed.</p>
          </div>
          <div style={styles.panel}>
            <h3 style={styles.panelTitle}>AI Coach</h3>
            <p style={styles.panelText}>Personalized feedback will be shown here once your data is connected.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

const styles: Record<string, CSSProperties> = {
  page: { minHeight: "100vh", padding: "32px", background: "linear-gradient(135deg, #f8fbff 0%, #eef4ff 100%)" },
  card: { maxWidth: "900px", margin: "0 auto", background: "white", borderRadius: "28px", padding: "32px", boxShadow: "0 20px 45px rgba(15, 23, 42, 0.08)", border: "1px solid #e2e8f0" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap", marginBottom: "24px" },
  eyebrow: { margin: 0, color: "#2563eb", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.04em" },
  title: { margin: "6px 0 0", color: "#0f172a", fontSize: "28px" },
  logout: { padding: "10px 16px", borderRadius: "999px", border: "1px solid #cbd5e1", background: "white", cursor: "pointer", fontWeight: 700 },
  grid: { display: "grid", gap: "16px", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" },
  panel: { padding: "20px", borderRadius: "20px", background: "linear-gradient(135deg, #f8fbff, #eff6ff)", border: "1px solid #dbeafe" },
  panelTitle: { margin: "0 0 8px", color: "#0f172a" },
  panelText: { margin: 0, color: "#475569", lineHeight: 1.5 },
  primaryAction: { marginTop: "18px", padding: "11px 16px", border: "none", borderRadius: "12px", background: "linear-gradient(90deg, #2563eb, #06b6d4)", color: "white", fontWeight: 700, cursor: "pointer" },
}

