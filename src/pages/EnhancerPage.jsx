import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useEnhancer, STAGES } from "../hooks/useEnhancer";
import DropZone from "../components/DropZone";
import ProgressView from "../components/ProgressView";
import ResultView from "../components/ResultView";
import "../styles/enhancer.css";

const EnhancerPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const {
    stage, progress, error,
    originalPreview, enhancedPreview,
    originalSize, enhancedSize,
    originalDimensions, enhancedDimensions,
    uploadFile, enhance, download, reset,
  } = useEnhancer();

  // Handle close button — sign out and go to login
  const handleClose = async () => {
    reset();
    await logout();
    navigate("/login", { replace: true });
  };

  // Format display name
  const displayName = user?.displayName || user?.email || "User";
  const initials = displayName.charAt(0).toUpperCase();

  return (
    <div className="enhancer-page">
      {/* ── Top bar ── */}
      <header className="topbar">
        <div className="topbar-logo">
          <div className="topbar-logo-icon">✦</div>
          <span className="topbar-logo-name">Pixel4K</span>
        </div>

        <div className="topbar-right">
          {/* User info */}
          <div className="topbar-user">
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt={displayName}
                className="topbar-avatar"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="topbar-avatar-fallback">{initials}</div>
            )}
            <span>{displayName}</span>
          </div>

          {/* Logout */}
          <button
            className="btn-logout"
            onClick={async () => { await logout(); navigate("/login"); }}
            aria-label="Logout"
          >
            Logout
          </button>

          {/* Close (X) button */}
          <button
            className="btn-close"
            onClick={handleClose}
            aria-label="Close app"
            title="Close app"
          >
            ✕
          </button>
        </div>
      </header>

      {/* ── Main content ── */}
      <main className="enhancer-content">
        {/* Title — shown when idle or ready */}
        {(stage === STAGES.IDLE || stage === STAGES.UPLOADING || stage === STAGES.READY) && (
          <>
            <h1 className="page-title">4K Photo Enhancer</h1>
            <p className="page-sub">Upload a low-quality image and watch it transform into 4K clarity</p>
          </>
        )}

        {/* IDLE: show drop zone */}
        {(stage === STAGES.IDLE || stage === STAGES.UPLOADING) && (
          <DropZone onFileSelected={uploadFile} />
        )}

        {/* ERROR */}
        {stage === STAGES.ERROR && (
          <div className="error-card fade-in">
            <div className="error-icon">⚠️</div>
            <p className="error-msg">{error}</p>
            <button className="btn-retry" onClick={reset}>Try Again</button>
          </div>
        )}

        {/* READY: preview + enhance button */}
        {stage === STAGES.READY && (
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "20px" }}>
            <div className="preview-card fade-in">
              <div className="preview-header">
                <span className="preview-label">📁 Uploaded Photo</span>
                <span className="preview-meta">Ready to enhance</span>
              </div>
              <div className="preview-img-wrap">
                <img src={originalPreview} alt="Uploaded photo preview" className="preview-img" />
              </div>
              <div className="preview-footer">
                <div className="file-info">
                  {originalSize && (
                    <div className="file-info-item">
                      <span className="file-info-label">File Size</span>
                      <span className="file-info-value">{originalSize} KB</span>
                    </div>
                  )}
                  {originalDimensions && (
                    <div className="file-info-item">
                      <span className="file-info-label">Resolution</span>
                      <span className="file-info-value">
                        {originalDimensions.width} × {originalDimensions.height}
                      </span>
                    </div>
                  )}
                </div>
                <button className="btn-retry" onClick={reset} aria-label="Remove and choose another">
                  ✕ Remove
                </button>
              </div>
            </div>

            {/* ENHANCE button fades in */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <button
                className="btn-enhance"
                onClick={enhance}
                aria-label="Start enhancement"
              >
                <span className="enhance-icon">✦</span>
                Enhance to 4K
              </button>
            </div>
          </div>
        )}

        {/* ENHANCING: progress bar */}
        {stage === STAGES.ENHANCING && <ProgressView progress={progress} />}

        {/* DONE: result */}
        {stage === STAGES.DONE && (
          <ResultView
            originalPreview={originalPreview}
            enhancedPreview={enhancedPreview}
            originalSize={originalSize}
            enhancedSize={enhancedSize}
            originalDimensions={originalDimensions}
            enhancedDimensions={enhancedDimensions}
            onDownload={download}
            onReset={reset}
          />
        )}
      </main>
    </div>
  );
};

export default EnhancerPage;
