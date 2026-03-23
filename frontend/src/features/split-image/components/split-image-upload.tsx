import { useRef, useState } from "react";

type SplitImageUploadProps = {
  fileName: string | null;
  onFileChange: (file: File) => Promise<void>;
};

export function SplitImageUpload({ fileName, onFileChange }: SplitImageUploadProps) {
  const [isDragActive, setIsDragActive] = useState(false);
  const dragDepthRef = useRef(0);

  async function handleFileSelection(file: File) {
    await onFileChange(file);
  }

  return (
    <section className="workspace-panel">
      <div className="panel-heading">
        <h2>1. Carga la imagen</h2>
        <p>Trabaja con una sola imagen local para definir la división inicial.</p>
      </div>

      <label
        className={`upload-dropzone ${isDragActive ? "is-drag-active" : ""}`}
        htmlFor="split-image-file"
        onDragEnter={(event) => {
          event.preventDefault();
          dragDepthRef.current += 1;
          setIsDragActive(true);
        }}
        onDragOver={(event) => {
          event.preventDefault();
          event.dataTransfer.dropEffect = "copy";
        }}
        onDragLeave={(event) => {
          event.preventDefault();
          dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);

          if (dragDepthRef.current === 0) {
            setIsDragActive(false);
          }
        }}
        onDrop={async (event) => {
          event.preventDefault();
          dragDepthRef.current = 0;
          setIsDragActive(false);

          const file = event.dataTransfer.files?.[0];

          if (!file) {
            return;
          }

          await handleFileSelection(file);
        }}
      >
        <input
          id="split-image-file"
          name="split-image-file"
          type="file"
          accept="image/*"
          onChange={async (event) => {
            const file = event.target.files?.[0];

            if (!file) {
              return;
            }

            await handleFileSelection(file);
            event.currentTarget.value = "";
          }}
        />
        <span className="upload-dropzone-title">Seleccionar imagen</span>
        <span className="upload-dropzone-copy">
          Arrastra una imagen aquí o usa el selector. La imagen se procesa localmente.
        </span>
        <span className="upload-dropzone-meta">
          {fileName ? `Archivo actual: ${fileName}` : "Aún no hay imagen cargada"}
        </span>
      </label>
    </section>
  );
}
