import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import jsPDF from 'jspdf';
import 'jspdf-autotable'; // Asegúrate de que esta importación esté presente
import { FileDown, Eye, X } from 'lucide-react';

const PdfExporter = ({ logEntries, dailyComment, userName, employeeNumber }) => {
  const [pdfPreviewUrl, setPdfPreviewUrl] = useState(null);

  const generatePdf = () => {
    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text("Bitácora Diaria de Tareas", 14, 22);

    doc.setFontSize(12);
    doc.text(`Fecha del Reporte: ${new Date().toLocaleDateString()}`, 14, 30);

    let yOffset = 40;

    // User Info
    doc.setFontSize(10);
    doc.text(`Nombre: ${userName || 'N/A'}`, 14, yOffset);
    doc.text(`Número de Empleado: ${employeeNumber || 'N/A'}`, 14, yOffset + 6);
    yOffset += 20; // Space after user info

    if (dailyComment) {
      doc.setFontSize(10);
      doc.text("Comentario del Día:", 14, yOffset);
      doc.setFontSize(10);
      doc.setTextColor(50, 50, 50);
      const splitComment = doc.splitTextToSize(dailyComment, 180);
      doc.text(splitComment, 14, yOffset + 6);
      yOffset += (splitComment.length * doc.getLineHeight()) + 10;
    }

    const tableColumn = ["Tarea", "Categoría", "Tiempo (min)", "Fecha", "Bloque Horario", "Comentario"];
    const tableRows = [];

    logEntries.forEach(entry => {
      const entryData = [
        entry.taskText,
        entry.category,
        entry.timeSpent,
        new Date(entry.date).toLocaleDateString(),
        entry.timeBlock, // timeBlock now stores the label directly
        entry.comment || "-"
      ];
      tableRows.push(entryData);
    });

    // Verifica si autoTable está disponible antes de llamarlo
    if (typeof doc.autoTable === 'function') {
      doc.autoTable({
        head: [tableColumn],
        body: tableRows,
        startY: yOffset,
        headStyles: { fillColor: [60, 179, 113] },
        styles: { fontSize: 9, cellPadding: 3 },
        margin: { top: 10 }
      });
    } else {
      console.error("jsPDF-AutoTable plugin not loaded. Please ensure 'jspdf-autotable' is imported correctly.");
      alert("Error al generar el PDF: El plugin de tablas no está cargado. Por favor, recarga la página o contacta al soporte.");
      return null;
    }
    return doc;
  };

  const handlePreviewPdf = () => {
    const doc = generatePdf();
    if (doc) {
      const pdfBlob = doc.output('blob');
      const url = URL.createObjectURL(pdfBlob);
      setPdfPreviewUrl(url);
    }
  };

  const handleDownloadPdf = () => {
    const doc = generatePdf();
    if (doc) {
      doc.save("bitacora_tareas_diaria.pdf");
    }
  };

  const closePreview = () => {
    if (pdfPreviewUrl) {
      URL.revokeObjectURL(pdfPreviewUrl);
      setPdfPreviewUrl(null);
    }
  };

  return (
    <motion.div 
      className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-6 shadow-xl mt-8 text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <h3 className="text-xl font-bold text-gray-800 mb-4">Exportar Bitácora a PDF</h3>
      <p className="text-gray-600 mb-6">Genera un reporte en PDF con todas las tareas registradas en tu bitácora diaria.</p>
      <div className="flex justify-center gap-4 mb-4">
        <motion.button
          onClick={handlePreviewPdf}
          className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Eye className="w-5 h-5" />
          Vista Previa
        </motion.button>
        <motion.button
          onClick={handleDownloadPdf}
          className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <FileDown className="w-5 h-5" />
          Descargar PDF
        </motion.button>
      </div>

      <AnimatePresence>
        {pdfPreviewUrl && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          >
            <div className="relative bg-white rounded-lg shadow-xl w-full max-w-4xl h-[90vh] flex flex-col">
              <button
                onClick={closePreview}
                className="absolute top-3 right-3 p-2 bg-gray-200 rounded-full hover:bg-gray-300 text-gray-700 z-10"
              >
                <X className="w-6 h-6" />
              </button>
              <iframe src={pdfPreviewUrl} className="w-full h-full border-none rounded-lg" title="PDF Preview"></iframe>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default PdfExporter;