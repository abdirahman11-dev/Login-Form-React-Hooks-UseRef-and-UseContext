import { AuthProvider, useAuth } from "./context/AuthContext";
import { LoginForm } from "./components/LoginForm";
import { Dashboard } from "./components/Dashboard";

function AppContent() {
  const { user } = useAuth();

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(135deg, #e8f0fe 0%, #f3e8ff 100%)",
      }}
    >
      <div className="col-11 col-sm-8 col-md-5 col-lg-4">
        <div
          className="card border-0 shadow-lg"
          style={{ borderRadius: "20px", overflow: "hidden" }}
        >
          <div
            className="card-header border-0 text-center py-4"
            style={{ background: "linear-gradient(135deg, #4f46e5, #7c3aed)" }}
          >
            <div className="fs-1 mb-1">🔐</div>
            <h5 className="text-white fw-bold mb-0">
              {user ? "Dashboard" : "Sign in to your account"}
            </h5>
          </div>

          <div className="card-body p-4">
            {user ? <Dashboard /> : <LoginForm />}
          </div>
        </div>

        <p className="text-center text-secondary small mt-3 opacity-75">
          Demo: any email + password ≥ 6 chars works.
        </p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
