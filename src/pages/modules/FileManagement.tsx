import { FileDropZone } from '../../components/files/FileDropZone'

export default function FileManagement() {
  return <div className="page-stack"><section className="page-heading"><div><span className="eyebrow">Enterprise document hub</span><h1>File Management</h1><p>Upload, preview, compression-ready images, document viewer, and PDF viewer workflows.</p></div></section><FileDropZone /></div>
}
