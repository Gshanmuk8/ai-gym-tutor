import { useEffect, useMemo, useState } from "react"
import type { CSSProperties } from "react"
import { useNavigate } from "react-router-dom"
import { supabase } from "../lib/supabase"
import { useAuth } from "../hooks/useAuth"

const steps = [
  { key: "age", label: "How old are you?", type: "number", placeholder: "25" },
  { key: "height", label: "What is your height in cm?", type: "number", placeholder: "175" },
  { key: "weight", label: "What is your weight in kg?", type: "number", placeholder: "70" },
  { key: "goal", label: "What is your main fitness goal?", type: "text", placeholder: "Build muscle, lose fat, or improve strength" },
  { key: "experience", label: "How would you describe your experience?", type: "text", placeholder: "Beginner, intermediate, or advanced" },
  { key: "injuries", label: "Any injuries or limitations?", type: "text", placeholder: "None or briefly describe any concerns" },
  { key: "equipment", label: "What equipment do you have access to?", type: "text", placeholder: "Home gym, dumbbells, resistance bands" },
  { key: "schedule", label: "What does your weekly schedule look like?", type: "text", placeholder: "3 days/week, mornings, busy weekdays" },
]

type UserProfile = {
  age: number | null
  height: number | null
  weight: number | null
  goal: string | null
  experience: string | null
  injuries: string | null
  equipment: string | null
  schedule: string | null
  onboarding_completed: boolean | null
}

const isProfileComplete = (profile: UserProfile | null) => {
  return Boolean(
    profile?.onboarding_completed ||
      (profile?.age != null &&
        profile?.height != null &&
        profile?.weight != null &&
        profile?.goal?.trim() !== "" &&
        profile?.experience?.trim() !== "" &&
        profile?.injuries?.trim() !== "" &&
        profile?.equipment?.trim() !== "" &&
        profile?.schedule?.trim() !== "")
  )
}

export default function Onboarding() {
  const [step, setStep] = useState(0)
  const [formData, setFormData] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [initialLoading, setInitialLoading] = useState(true)
  const navigate = useNavigate()
  const { user } = useAuth()

  const currentStep = steps[step]
  const progress = useMemo(() => ((step + 1) / steps.length) * 100, [step])

  useEffect(() => {
    if (!user) return

    const userId = user.id

    const loadProfile = async () => {
      const { data: profile } = await supabase
        .from("users_profile")
        .select("age, height, weight, goal, experience, injuries, equipment, schedule, onboarding_completed")
        .eq("id", userId)
        .single()

      if (isProfileComplete(profile)) {
        navigate("/home", { replace: true })
        return
      }

      if (profile) {
        setFormData({
          age: profile.age?.toString() ?? "",
          height: profile.height?.toString() ?? "",
          weight: profile.weight?.toString() ?? "",
          goal: profile.goal ?? "",
          experience: profile.experience ?? "",
          injuries: profile.injuries ?? "",
          equipment: profile.equipment ?? "",
          schedule: profile.schedule ?? "",
        })
      }

      setInitialLoading(false)
    }

    loadProfile()
  }, [navigate, user])

  const validateField = (key: string, value: string) => {
    if (!value.trim()) return "Please answer this question before continuing."

    if (["age", "height", "weight"].includes(key)) {
      const number = Number(value)
      if (!Number.isFinite(number) || number <= 0) {
        return "Please enter a valid number for this field."
      }
    }

    return ""
  }

  const validateCurrentStep = () => {
    return validateField(currentStep.key, formData[currentStep.key] ?? "")
  }

  const validateAll = () => {
    for (const stepItem of steps) {
      const errorMessage = validateField(stepItem.key, formData[stepItem.key] ?? "")
      if (errorMessage) return errorMessage
    }
    return ""
  }

  const isComplete = steps.every((stepItem) => !validateField(stepItem.key, formData[stepItem.key] ?? ""))

  const handleChange = (value: string) => {
    setFormData((prev) => ({ ...prev, [currentStep.key]: value }))
  }

  const handlePrevious = () => {
    setError("")
    setStep((prev) => Math.max(prev - 1, 0))
  }

  const handleNext = async () => {
    const fieldError = validateCurrentStep()
    if (fieldError) {
      setError(fieldError)
      return
    }

    setError("")

    if (step < steps.length - 1) {
      setStep((prev) => prev + 1)
      return
    }

    if (!user?.id) {
      navigate("/login")
      return
    }

    const allError = validateAll()
    if (allError) {
      setError(allError)
      return
    }

    setLoading(true)

    const payload = {
      email: user.email ?? "",
      name: user.user_metadata?.name ?? user.email?.split("@")[0] ?? "User",
      age: Number(formData.age),
      height: Number(formData.height),
      weight: Number(formData.weight),
      goal: formData.goal.trim(),
      experience: formData.experience.trim(),
      injuries: formData.injuries.trim(),
      equipment: formData.equipment.trim(),
      schedule: formData.schedule.trim(),
      onboarding_completed: true,
    }

    const { error: saveError } = await supabase.from("users_profile").update(payload).eq("id", user.id)

    if (saveError) {
      setError("We couldn't save your onboarding details. Please try again.")
      setLoading(false)
      return
    }

    setLoading(false)
    navigate("/home", { replace: true })
  }

  if (initialLoading || !user) {
    return <p className="screen-message">Loading onboarding...</p>
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.stepHeader}>
          {steps.map((item, index) => (
            <div
              key={item.key}
              style={{
                ...styles.stepDot,
                ...(index === step ? styles.stepDotActive : {}),
              }}
            >
              {index + 1}
            </div>
          ))}
        </div>

        <div style={styles.progressWrap}>
          <div style={styles.progressBar}>
            <div style={{ ...styles.progressFill, width: `${progress}%` }} />
          </div>
          <p style={styles.progressText}>{step + 1} of {steps.length}</p>
        </div>

        <div style={styles.hero}>
          <p style={styles.eyebrow}>AI Coach</p>
          <h1 style={styles.title}>Let's understand your body.</h1>
          <p style={styles.subtitle}>A few guided questions will help us shape a smarter fitness plan for you.</p>
        </div>

        <div style={styles.questionCard}>
          <label style={styles.label}>{currentStep.label}</label>
          <input
            style={styles.input}
            type={currentStep.type}
            placeholder={currentStep.placeholder}
            value={formData[currentStep.key] ?? ""}
            onChange={(e) => handleChange(e.target.value)}
          />
          {error ? <p style={styles.error}>{error}</p> : null}
        </div>

        <div style={styles.actions}>
          <button style={{ ...styles.button, ...styles.secondaryButton }} onClick={handlePrevious} disabled={step === 0 || loading}>
            Previous
          </button>
          <button style={styles.button} onClick={handleNext} disabled={loading || (step === steps.length - 1 && !isComplete)}>
            {loading ? "Saving..." : step === steps.length - 1 ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </div>
  )
}

const styles: Record<string, CSSProperties> = {
  page: { minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", background: "linear-gradient(135deg, #f8fbff 0%, #eef4ff 100%)" },
  card: { width: "100%", maxWidth: "680px", background: "white", borderRadius: "28px", padding: "32px", boxShadow: "0 20px 45px rgba(15, 23, 42, 0.08)", border: "1px solid #e2e8f0" },
  stepHeader: { display: "flex", gap: "10px", marginBottom: "20px", justifyContent: "center", flexWrap: "wrap" },
  stepDot: { width: "36px", height: "36px", borderRadius: "50%", display: "grid", placeItems: "center", background: "#e2e8f0", color: "#64748b", fontWeight: 700 },
  stepDotActive: { background: "#2563eb", color: "white" },
  progressWrap: { marginBottom: "24px" },
  progressBar: { height: "10px", borderRadius: "999px", background: "#e2e8f0", overflow: "hidden" },
  progressFill: { height: "100%", background: "linear-gradient(90deg, #2563eb, #14b8a6)", borderRadius: "999px" },
  progressText: { margin: "8px 0 0", color: "#64748b", fontSize: "14px" },
  hero: { marginBottom: "20px" },
  eyebrow: { margin: 0, color: "#2563eb", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.04em" },
  title: { margin: "8px 0 8px", color: "#0f172a", fontSize: "28px" },
  subtitle: { margin: 0, color: "#64748b", fontSize: "16px", lineHeight: 1.6 },
  questionCard: { padding: "20px", borderRadius: "20px", background: "linear-gradient(135deg, #f8fbff, #eff6ff)", border: "1px solid #dbeafe", marginBottom: "20px" },
  label: { display: "block", fontWeight: 700, color: "#0f172a", marginBottom: "10px" },
  input: { width: "100%", padding: "12px 14px", borderRadius: "12px", border: "1px solid #cbd5e1", boxSizing: "border-box" },
  actions: { display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "flex-end" },
  button: { minWidth: "120px", padding: "12px 16px", border: "none", borderRadius: "12px", background: "linear-gradient(90deg, #2563eb, #06b6d4)", color: "white", fontWeight: 700, cursor: "pointer" },
  secondaryButton: { background: "#f8fafc", color: "#0f172a", border: "1px solid #cbd5e1" },
  error: { marginTop: "12px", color: "#dc2626", fontSize: "14px" },
}






