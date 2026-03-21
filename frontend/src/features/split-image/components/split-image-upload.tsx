type SplitImageUploadProps = {
  fileName: string | null;
  onFileChange: (file: File) => Promise<void>;
};

export function SplitImageUpload({ fileName, onFileChange }: SplitImageUploadProps) {
  return (
    <section className="workspace-panel">
      <div className="panel-heading">
        <h2>1. Carga la imagen</h2>
        <p>Trabaja con una sola imagen local para definir la división inicial.</p>
      </div>

      <label className="upload-dropzone" htmlFor="split-image-file">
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

            await onFileChange(file);
            event.currentTarget.value = "";
          }}
        />
        <span className="upload-dropzone-title">Seleccionar imagen</span>
        <span className="upload-dropzone-copy">
          Formatos soportados por el navegador. La imagen se procesa localmente.
        </span>
        <span className="upload-dropzone-meta">
          {fileName ? `Archivo actual: ${fileName}` : "Aún no hay imagen cargada"}
        </span>
      </label>
    </section>
  );
}
