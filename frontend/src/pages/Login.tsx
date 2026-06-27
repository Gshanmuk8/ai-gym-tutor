import { useState } from "react"
import type { CSSProperties } from "react"
import { supabase } from "../lib/supabase"
import { useNavigate, Link, useLocation } from "react-router-dom"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogin = async () => {
    setError("")

    if (!email.trim() || !password) {
      setError("Please enter both email and password.")
      return
    }

    setLoading(true)

    const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })

    if (error) {
      setError("We couldn't sign you in. Please check your email and password.")
      setLoading(false)
      return
    }

    const userId = data.user?.id

    if (!userId) {
      setError("Unable to complete login. Please try again.")
      setLoading(false)
      return
    }

    const { data: profile } = await supabase
      .from("users_profile")
      .select("onboarding_completed")
      .eq("id", userId)
      .single()

    setLoading(false)

    const requestedPath = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname

    if (profile?.onboarding_completed) {
      navigate(requestedPath && requestedPath !== "/login" ? requestedPath : "/home", { replace: true })
    } else {
      navigate("/onboarding", { replace: true })
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Welcome back</h1>
        <p style={styles.subtitle}>Log in and continue your fitness journey.</p>

        {error ? <p style={styles.error}>{error}</p> : null}

        <input
          style={styles.input}
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.button} onClick={handleLogin} disabled={loading}>
          {loading ? "Signing in..." : "Login"}
        </button>

        <p style={styles.footer}>
          New here? <Link to="/signup" style={styles.link}>Create an account</Link>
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
}

