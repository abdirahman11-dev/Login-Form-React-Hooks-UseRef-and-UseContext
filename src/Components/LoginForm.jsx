import { useRef } from "react";
import { useAuth } from "../context/AuthContext";
import { InputField } from "./InputField";

export function LoginForm() {
  const emailRef    = useRef(null);   // useRef — direct DOM access
  const passwordRef = useRef(null);

  const { login, loading, error } = useAuth();  // useContext (via custom hook)

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email    = emailRef.current.value.trim();
    const password = passwordRef.current.value;

    if (!email || !password) {
      if (!email) emailRef.current.focus();
      else passwordRef.current.focus();
      return;
    }

    const success = await login(email, password);

    if (!success) {
      passwordRef.current.value = "";
      passwordRef.current.focus();
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>

      <InputField
        id="email"
        label="Email address"
        type="email"
        placeholder="you@example.com"
        inputRef={emailRef}
        autoFocus
      />

      <InputField
        id="password"
        label="Password"
        type="password"
        placeholder="••••••••"
        inputRef={passwordRef}
      />

      {error && (
        <div className="alert alert-danger py-2 small mb-3" role="alert">
          {error}
        </div>
      )}

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="form-check">
          <input className="form-check-input" type="checkbox" id="rememberMe" />
          <label className="form-check-label small text-secondary" htmlFor="rememberMe">
            Remember me
          </label>
        </div>
        <a href="#" className="small text-decoration-none">Forgot password?</a>
      </div>

      <button
        type="submit"
        className="btn btn-primary btn-lg w-100 fw-semibold"
        disabled={loading}
        style={{ borderRadius: "10px" }}
      >
        {loading
          ? <><span className="spinner-border spinner-border-sm me-2" role="status" />Signing in…</>
          : "Sign in"
        }
      </button>

      <p className="text-center text-secondary small mt-4 mb-0">
        No account?{" "}
        <a href="#" className="text-decoration-none fw-semibold">Create one free</a>
      </p>
    </form>
  );
}