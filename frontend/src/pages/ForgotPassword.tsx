import { useState } from "react"
import type { CSSProperties } from "react"
import { supabase } from "../lib/supabase"
import { Link } from "react-router-dom"

export default function ForgotPassword() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const handleReset = async () => {
    setMessage("")
    setError("")

    if (!email.trim()) {
      setError("Please enter your email address.")
      return
    }

    setLoading(true)
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/login`,
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    setMessage("Password reset email sent. Check your inbox.")
    setLoading(false)
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Reset your password</h1>
        <p style={styles.subtitle}>Enter your email and we'll send you a reset link.</p>

        {error ? <p style={styles.error}>{error}</p> : null}
        {message ? <p style={styles.success}>{message}</p> : null}

        <input style={styles.input} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />

        <button style={styles.button} onClick={handleReset} disabled={loading}>
          {loading ? "Sending..." : "Send reset link"}
        </button>

        <p style={styles.footer}>
          <Link to="/login" style={styles.link}>Back to login</Link>
        </p>
      </div>
    </div>
  )
}

const styles: Record<string, CSSProperties> = {
  page: { minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, #f8fbff 0%, #eef4ff 100%)", padding: "24px" },
  card: { width: "100%", maxWidth: "420px", background: "white", borderRadius: "24px", padding: "32px", boxShadow: "0 20px 45px rgba(15, 23, 42, 0.08)", border: "1px solid #e2e8f0" },
  title: { margin: "0 0 8px", color: "#0f172a", fontSize: "28px" },
  subtitle: { margin: "0 0 20px", color: "#64748b" },
  input: { width: "100%", padding: "12px 14px", borderRadius: "12px", border: "1px solid #cbd5e1", marginBottom: "12px", boxSizing: "border-box" },
  button: { width: "100%", padding: "12px 16px", border: "none", borderRadius: "12px", background: "linear-gradient(90deg, #2563eb, #06b6d4)", color: "white", fontWeight: 700, cursor: "pointer", marginTop: "8px" },
  footer: { marginTop: "16px", color: "#64748b", textAlign: "center" },
  link: { color: "#2563eb", textDecoration: "none" },
  error: { marginTop: "0", marginBottom: "16px", color: "#dc2626", fontSize: "14px" },
  success: { marginTop: "0", marginBottom: "16px", color: "#16a34a", fontSize: "14px" },
}

