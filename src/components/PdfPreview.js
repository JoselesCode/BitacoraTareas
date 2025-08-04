import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { FileText, XCircle } from 'lucide-react';

const PdfPreview = ({ logEntries, dailyComment, onClose }) => {
  const iframeRef = useRef(null);

  useEffect(() => {
    const generatePdf = () => {
      const doc = new jsPDF();

      doc.setFontSize(20);
      doc.text("Bitácora Diaria de Tareas", 14, 22);

      doc.setFontSize(12);
      doc.text(`Fecha del Reporte: ${new Date().toLocaleDateString()}`, 14, 30);

      let yOffset = 40; // Initial Y position for content

      if (dailyComment) {
        doc.setFontSize(10);
        doc.text("Comentario del Día:", 14, yOffset);
        doc.setFontSize(10);
        doc.setTextColor(50, 50, 50);
        const splitComment = doc.splitTextToSize(dailyComment, 180); // Max width 180mm
        doc.text(splitComment, 14, yOffset + 6);
        yOffset += (splitComment.length * doc.getLineHeight()) + 10; // Adjust yOffset based on comment height
      }

      const tableColumn = ["Tarea", "Categoría", "Tiempo (min)", "Fecha", "Bloque Horario", "Comentario"];
      const tableRows = [];

      logEntries.forEach(entry => {
        const entryData = [
          entry.taskText,
          entry.category,
          entry.timeSpent,
          new Date(entry.date).toLocaleDateString(),
          entry.timeBlock, // Use the timeBlock label directly
          entry.comment || "-"
        ];
        tableRows.push(entryData);
      });

      if (typeof doc.autoTable === 'function') {
        doc.autoTable({
          head: [tableColumn],
          body: tableRows,
          startY: yOffset,
          headStyles: { fillColor: [60, 179, 113] }, // Green header
          styles: { fontSize: 9, cellPadding: 3 },
          margin: { top: 10 }
        });
      } else {
        console.error("jsPDF-AutoTable plugin not loaded. Please ensure 'jspdf-autotable' is imported correctly.");
        alert("Error al generar el PDF: El plugin de tablas no está cargado. Por favor, recarga la página o contacta al soporte.");
        return;
      }

      const pdfDataUri = doc.output('datauristring');
      if (iframeRef.current) {
        iframeRef.current.src = pdfDataUri;
      }
    };

    generatePdf();
  }, [logEntries, dailyComment]);

  return (
    <motion.div
      className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl h-[90vh] flex flex-col"
        initial={{ scale: 0.9, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 50 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
            <FileText className="w-6 h-6 text-blue-500" />
            Vista Previa del PDF
          </h2>
          <motion.button
            onClick={onClose}
            className="p-2 bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <XCircle className="w-5 h-5" />
          </motion.button>
        </div>
        <div className="flex-1 p-4">
          <iframe ref={iframeRef} className="w-full h-full border-none rounded-xl" title="PDF Preview"></iframe>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PdfPreview;