import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import "../styles/login.css";

const GoogleIcon = () => (
  <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.35-8.16 2.35-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
    <path fill="none" d="M0 0h48v48H0z"/>
  </svg>
);

const LoginPage = () => {
  const { user, signInWithGoogle, error } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState(null);

  // If already logged in, redirect
  if (user) {
    navigate("/enhance", { replace: true });
    return null;
  }

  const handleGoogleLogin = async () => {
    setLoading(true);
    setLocalError(null);
    try {
      await signInWithGoogle();
      navigate("/enhance", { replace: true });
    } catch (err) {
      setLocalError("Sign-in was cancelled or failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const displayError = localError || error;

  return (
    <div className="login-page">
      {/* Animated background orbs */}
      <div className="login-bg" aria-hidden="true">
        <div className="login-orb login-orb-1" />
        <div className="login-orb login-orb-2" />
        <div className="login-orb login-orb-3" />
      </div>

      <div className="login-card">
        {/* Logo */}
        <div className="login-logo">
          <div className="login-logo-icon">✦</div>
          <div>
            <div className="login-logo-text">Pixel4K</div><br/>
            <div className="login-logo-badge">AI PHOTO ENHANCER</div>
          </div>
        </div>

        <h1 className="login-headline">
          Bring your photos<br />to life in 4K
        </h1>
        <p className="login-subline">
          Upload any low-quality image and our AI engine upscales it
          to stunning 4K resolution — in seconds.
        </p>

        <div className="login-divider"><span>Continue with</span></div>

        {/* Error message */}
        {displayError && (
          <div className="login-error" role="alert">
            ⚠ {displayError}
          </div>
        )}

        {/* Google sign-in button */}
        <button
          className="btn-google"
          onClick={handleGoogleLogin}
          disabled={loading}
          aria-label="Sign in with Google"
        >
          {loading ? (
            <div className="btn-spinner" />
          ) : (
            <GoogleIcon />
          )}
          {loading ? "Signing you in…" : "Continue with Google"}
        </button>

        {/* Feature highlights */}
        <ul className="login-features">
          {[
            "4× upscaling with Canvas multi-step algorithm",
            "Compare original vs enhanced side by side",
            "Download as high-quality JPEG — no watermarks",
          ].map((f) => (
            <li key={f}>
              <span className="feature-dot" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default LoginPage;
