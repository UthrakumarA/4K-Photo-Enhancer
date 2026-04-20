import { useState, useCallback, useRef } from "react";
import imageCompression from "browser-image-compression";


// Enhancement stages for UI feedback
export const STAGES = {
  IDLE: "idle",
  UPLOADING: "uploading",
  READY: "ready",
  ENHANCING: "enhancing",
  DONE: "done",
  ERROR: "error",
};

export const useEnhancer = () => {
  const [stage, setStage] = useState(STAGES.IDLE);
  const [originalFile, setOriginalFile] = useState(null);
  const [originalPreview, setOriginalPreview] = useState(null);
  const [enhancedPreview, setEnhancedPreview] = useState(null);
  const [enhancedBlob, setEnhancedBlob] = useState(null);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);
  const [originalSize, setOriginalSize] = useState(null);
  const [enhancedSize, setEnhancedSize] = useState(null);
  const [originalDimensions, setOriginalDimensions] = useState(null);
  const [enhancedDimensions, setEnhancedDimensions] = useState(null);
  const cancelRef = useRef(false);

  // Read file and create preview URL
  const readFileAsDataURL = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  // Get image dimensions
  const getImageDimensions = (src) =>
    new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
      img.src = src;
    });

  // Core enhancement: upscale using Canvas API
  const enhanceImageOnCanvas = async (file, onProgress) => {
    const dataURL = await readFileAsDataURL(file);
    const img = new Image();

    return new Promise((resolve, reject) => {
      img.onload = async () => {
        try {
          // Target: 4x upscale, max 8192px
          const scale = 4;
          const maxDim = 8192;
          let newW = Math.min(img.naturalWidth * scale, maxDim);
          let newH = Math.min(img.naturalHeight * scale, maxDim);

          // Maintain aspect ratio
          const ratio = img.naturalWidth / img.naturalHeight;
          if (newW / newH > ratio) newW = Math.round(newH * ratio);
          else newH = Math.round(newW / ratio);

          onProgress(20);

          const canvas = document.createElement("canvas");
          canvas.width = newW;
          canvas.height = newH;
          const ctx = canvas.getContext("2d");

          // Enable smooth scaling
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "high";

          onProgress(40);

          // Multi-step upscaling for better quality
          let srcCanvas = document.createElement("canvas");
          srcCanvas.width = img.naturalWidth;
          srcCanvas.height = img.naturalHeight;
          const srcCtx = srcCanvas.getContext("2d");
          srcCtx.drawImage(img, 0, 0);

          // Step up in 2x increments
          let currentW = img.naturalWidth;
          let currentH = img.naturalHeight;
          let current = srcCanvas;

          while (currentW < newW || currentH < newH) {
            const stepW = Math.min(currentW * 2, newW);
            const stepH = Math.min(currentH * 2, newH);
            const step = document.createElement("canvas");
            step.width = stepW;
            step.height = stepH;
            const stepCtx = step.getContext("2d");
            stepCtx.imageSmoothingEnabled = true;
            stepCtx.imageSmoothingQuality = "high";
            stepCtx.drawImage(current, 0, 0, stepW, stepH);
            current = step;
            currentW = stepW;
            currentH = stepH;
          }

          onProgress(70);

          // Draw onto final canvas with sharpening filter
          ctx.filter = "contrast(1.05) saturate(1.1)";
          ctx.drawImage(current, 0, 0, newW, newH);

          onProgress(90);

          canvas.toBlob(
            (blob) => {
              resolve({ blob, width: newW, height: newH });
            },
            "image/jpeg",
            0.96
          );
        } catch (e) {
          reject(e);
        }
      };
      img.onerror = reject;
      img.src = dataURL;
    });
  };

  // Handle file upload
  const uploadFile = useCallback(async (file) => {
    if (!file) return;

    // Validate
    const validTypes = ["image/jpeg", "image/png", "image/webp", "image/bmp"];
    if (!validTypes.includes(file.type)) {
      setError("Please upload a valid image (JPG, PNG, WEBP, BMP).");
      setStage(STAGES.ERROR);
      return;
    }
    if (file.size > 30 * 1024 * 1024) {
      setError("File too large. Max 30MB allowed.");
      setStage(STAGES.ERROR);
      return;
    }

    setStage(STAGES.UPLOADING);
    setError(null);
    cancelRef.current = false;

    try {
      const preview = await readFileAsDataURL(file);
      const dims = await getImageDimensions(preview);

      setOriginalFile(file);
      setOriginalPreview(preview);
      setOriginalSize((file.size / 1024).toFixed(1));
      setOriginalDimensions(dims);
      setStage(STAGES.READY);
    } catch (e) {
      setError("Failed to read the image. Please try another file.");
      setStage(STAGES.ERROR);
    }
  }, []);

  // Simulate enhancement steps with progress
  const enhance = useCallback(async () => {
    if (!originalFile) return;
    setStage(STAGES.ENHANCING);
    setProgress(0);
    setError(null);
    cancelRef.current = false;

    try {
      const { blob, width, height } = await enhanceImageOnCanvas(
        originalFile,
        (p) => {
          if (!cancelRef.current) setProgress(p);
        }
      );

      if (cancelRef.current) return;

      setProgress(100);
      const url = URL.createObjectURL(blob);
      setEnhancedPreview(url);
      setEnhancedBlob(blob);
      setEnhancedSize((blob.size / 1024).toFixed(1));
      setEnhancedDimensions({ width, height });

      setTimeout(() => {
        if (!cancelRef.current) setStage(STAGES.DONE);
      }, 400);
    } catch (e) {
      setError("Enhancement failed. Please try again.");
      setStage(STAGES.ERROR);
    }
  }, [originalFile]);

  // Download enhanced photo
  const download = useCallback(() => {
    if (!enhancedBlob || !originalFile) return;
    const ext = ".jpg";
    const baseName = originalFile.name.replace(/\.[^/.]+$/, "");
    const url = URL.createObjectURL(enhancedBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${baseName}_4K_enhanced${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [enhancedBlob, originalFile]);

  // Reset everything
  const reset = useCallback(() => {
    cancelRef.current = true;
    if (enhancedPreview) URL.revokeObjectURL(enhancedPreview);
    setStage(STAGES.IDLE);
    setOriginalFile(null);
    setOriginalPreview(null);
    setEnhancedPreview(null);
    setEnhancedBlob(null);
    setProgress(0);
    setError(null);
    setOriginalSize(null);
    setEnhancedSize(null);
    setOriginalDimensions(null);
    setEnhancedDimensions(null);
  }, [enhancedPreview]);

  return {
    stage, progress, error,
    originalPreview, enhancedPreview,
    originalSize, enhancedSize,
    originalDimensions, enhancedDimensions,
    uploadFile, enhance, download, reset,
  };
};
