import { useAuth } from "../context/AuthContext";

export function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="text-center py-4">
      <div
        className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto mb-4 fs-3 fw-bold"
        style={{ width: 72, height: 72 }}
      >
        {user.email[0].toUpperCase()}
      </div>

      <h4 className="fw-bold mb-1">Welcome back!</h4>
      <p className="text-secondary mb-4">{user.email}</p>

      <div className="alert alert-success py-2 small mb-4">
        ✅ You are now logged in successfully.
      </div>

      <button
        onClick={logout}
        className="btn btn-outline-danger fw-semibold px-4"
        style={{ borderRadius: "10px" }}
      >
        Sign out
      </button>
    </div>
  );
}
