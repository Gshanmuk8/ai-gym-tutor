import { useAuth } from "../hooks/useAuth"
import { Navigate, useLocation } from "react-router-dom"

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactElement
}) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <p className="screen-message">Loading...</p>

  if (!user) return <Navigate to="/login" replace state={{ from: location }} />

  return children
}
