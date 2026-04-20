const ResultView = ({
  originalPreview,
  enhancedPreview,
  originalSize,
  enhancedSize,
  originalDimensions,
  enhancedDimensions,
  onDownload,
  onReset,
}) => {
  const sizeIncrease = originalSize && enhancedSize
    ? ((enhancedSize / originalSize - 1) * 100).toFixed(0)
    : null;

  return (
    <div className="result-section">
      {/* Success badge */}
      <div className="result-badge">
        ✦ Enhancement Complete
      </div>

      {/* Side-by-side compare */}
      <div className="compare-wrap">
        <div className="compare-header">
          <div className="compare-tab original">Original</div>
          <div className="compare-tab enhanced">
            <span>4K Enhanced ✦</span>
          </div>
        </div>
        <div className="compare-images">
          <div className="compare-pane">
            <img src={originalPreview} alt="Original photo" loading="lazy" />
          </div>
          <div className="compare-pane enhanced">
            <img src={enhancedPreview} alt="Enhanced 4K photo" loading="lazy" />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-row">
        <div className="stat-card">
          <span className="stat-label">Original Size</span>
          <span className="stat-value">{originalSize} KB</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Enhanced Size</span>
          <span className="stat-value accent">{enhancedSize} KB</span>
          {sizeIncrease && <span className="stat-change">+{sizeIncrease}%</span>}
        </div>
        {originalDimensions && (
          <div className="stat-card">
            <span className="stat-label">Original Res</span>
            <span className="stat-value">{originalDimensions.width}×{originalDimensions.height}</span>
          </div>
        )}
        {enhancedDimensions && (
          <div className="stat-card">
            <span className="stat-label">Enhanced Res</span>
            <span className="stat-value accent">{enhancedDimensions.width}×{enhancedDimensions.height}</span>
            <span className="stat-change">4× upscale</span>
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div className="action-row">
        <button className="btn-download" onClick={onDownload} aria-label="Download enhanced photo">
          ⬇ Download Enhanced Photo
        </button>
        <button className="btn-upload-again" onClick={onReset} aria-label="Upload another photo">
          ↩ Upload Another Photo
        </button>
      </div>
    </div>
  );
};

export default ResultView;
