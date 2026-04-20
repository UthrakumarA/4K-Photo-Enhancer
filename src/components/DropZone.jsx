import { useDropZone } from "../hooks/useDropZone";

const DropZone = ({ onFileSelected }) => {
  const { isDragging, inputRef, dropZoneProps, handleFileChange, openFilePicker } =
    useDropZone(onFileSelected);

  return (
    <div
      className={`drop-zone${isDragging ? " dragging" : ""}`}
      onClick={openFilePicker}
      role="button"
      tabIndex={0}
      aria-label="Upload photo — click or drag and drop"
      onKeyDown={(e) => e.key === "Enter" && openFilePicker()}
      {...dropZoneProps}
    >
      <div className="drop-icon">🖼️</div>
      <p className="drop-title">
        {isDragging ? "Release to upload" : "Drop your photo here"}
      </p>
      <p className="drop-sub">or click to browse from your device</p>
      <button
        className="drop-browse"
        onClick={(e) => { e.stopPropagation(); openFilePicker(); }}
        tabIndex={-1}
      >
        Browse Files
      </button>
      <p className="drop-formats">JPG · PNG · WEBP · BMP · Max 30MB</p>

      {/* Hidden file input */}
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/bmp"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />
    </div>
  );
};

export default DropZone;
