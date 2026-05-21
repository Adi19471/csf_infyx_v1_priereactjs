import { FileUpload } from 'primereact/fileupload'
import { Button } from 'primereact/button'

export function FileDropZone() {
  return (
    <article className="panel">
      <header><h3>File Management</h3><span>Drag drop upload, preview, download, PDF/document viewer ready</span></header>
      <FileUpload name="files[]" multiple customUpload uploadHandler={() => null} accept="image/*,.pdf,.doc,.docx,.xlsx" maxFileSize={3000000} emptyTemplate={<p>Drag files here for compression, preview, and workflow routing.</p>} />
      <div className="file-preview">
        {['invoice-may.pdf', 'warehouse-photo.jpg', 'finance-export.xlsx'].map((file) => (
          <div key={file}><i className="pi pi-file" /><span>{file}</span><Button icon="pi pi-download" text rounded aria-label={`Download ${file}`} /></div>
        ))}
      </div>
    </article>
  )
}
