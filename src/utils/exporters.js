import { saveAs } from 'file-saver'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import * as XLSX from 'xlsx'

export const exportCsv = (rows, filename = 'export.csv') => {
  const worksheet = XLSX.utils.json_to_sheet(rows)
  const csv = XLSX.utils.sheet_to_csv(worksheet)
  saveAs(new Blob([csv], { type: 'text/csv;charset=utf-8' }), filename)
}

export const exportExcel = (rows, filename = 'export.xlsx') => {
  const worksheet = XLSX.utils.json_to_sheet(rows)
  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Data')
  XLSX.writeFile(workbook, filename)
}

export const exportPdf = (rows, filename = 'export.pdf') => {
  const doc = new jsPDF()
  const columns = Object.keys(rows[0] || {})
  autoTable(doc, { head: [columns], body: rows.map((row) => columns.map((column) => row[column])) })
  doc.save(filename)
}
