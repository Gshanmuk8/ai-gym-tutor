import { useState } from "react"
import type { CSSProperties } from "react"
import { supabase } from "../lib/supabase"
import { useNavigate, Link } from "react-router-dom"

export default function Signup() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const navigate = useNavigate()

  const handleSignup = async () => {
    setError("")
    setSuccess("")

    if (!email.trim()) {
      setError("Email is required.")
      return
    }

    if (!password) {
      setError("Password is required.")
      return
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.")
      return
    }

    setLoading(true)

    const cleanEmail = email.trim()
    const { data, error } = await supabase.auth.signUp({
      email: cleanEmail,
      password,
      options: {
        data: {
          name: cleanEmail.split("@")[0],
        },
      },
    })

    if (error) {
      const message = error.message.toLowerCase().includes("already")
        ? "An account with this email already exists. Try logging in instead."
        : error.message
      setError(message)
      setLoading(false)
      return
    }

    if (data.user?.id) {
      const { error: profileError } = await supabase.from("users_profile").upsert(
        [
          {
            id: data.user.id,
            email: data.user.email ?? cleanEmail,
            name: data.user.email?.split("@")[0] || "User",
            age: null,
            weight: null,
            height: null,
            goal: "",
            experience: "",
            injuries: "",
            equipment: "",
            schedule: "",
            onboarding_completed: false,
          },
        ],
        { onConflict: "id" }
      )

      if (profileError) {
        setError("Your account was created, but we couldn't prepare your profile. Please log in and try again.")
        setLoading(false)
        return
      }
    }

    setLoading(false)
    setSuccess("Account created. Check your email to confirm signup.")
    setTimeout(() => navigate("/login"), 700)
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Create your account</h1>
        <p style={styles.subtitle}>Start your AI-powered fitness journey today.</p>

        {error ? <p style={styles.error}>{error}</p> : null}
        {success ? <p style={styles.success}>{success}</p> : null}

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

        <button style={styles.button} onClick={handleSignup} disabled={loading}>
          {loading ? "Creating account..." : "Sign up"}
        </button>

        <p style={styles.footer}>
          Already have an account? <Link to="/login" style={styles.link}>Log in</Link>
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

