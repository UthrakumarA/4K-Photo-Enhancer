const STEPS = [
  { id: "analyze",    label: "Analyzing",    threshold: 20 },
  { id: "upscale",    label: "Upscaling",    threshold: 50 },
  { id: "sharpen",    label: "Sharpening",   threshold: 75 },
  { id: "finalise",   label: "Finalising",   threshold: 90 },
];

const ProgressView = ({ progress }) => {
  return (
    <div className="progress-section">
      <div className="progress-card">
        <div className="progress-icon">⚡</div>
        <h2 className="progress-title">Enhancing your photo…</h2>

        <p className="progress-pct">{progress}%</p>

        <div className="progress-bar-wrap" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
          <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="progress-steps">
          {STEPS.map((step) => {
            const isDone   = progress > step.threshold;
            const isActive = !isDone && progress >= (step.threshold - 20);
            return (
              <span
                key={step.id}
                className={`progress-step${isDone ? " done" : isActive ? " active" : ""}`}
              >
                {isDone ? "✓ " : isActive ? "⬤ " : ""}{step.label}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProgressView;
