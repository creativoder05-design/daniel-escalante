import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const generatePDF = async (elementId: string, clientName: string) => {
  const element = document.getElementById(elementId);
  if (!element) return;

  try {
    // High scale for better quality
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      windowWidth: element.scrollWidth,
      windowHeight: element.scrollHeight
    });

    const imgData = canvas.toDataURL('image/png');
    
    // A4 dimensions in mm
    const pdfWidth = 210;
    const pdfHeight = 297;
    
    // Calculate aspect ratio to fit the image
    const imgProps = canvas.width / canvas.height;
    const pdfImgHeight = pdfWidth / imgProps;

    const pdf = new jsPDF('p', 'mm', 'a4');
    
    // If content is longer than one page, we might need logic for multi-page,
    // but for a quotation, usually it fits or we scale it down.
    // Here we simply add the image.
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfImgHeight);
    
    const sanitizedName = clientName.replace(/[^a-z0-9]/gi, '_').substring(0, 20);
    pdf.save(`Cotizacion_${sanitizedName}.pdf`);
  } catch (error) {
    console.error("Error generating PDF:", error);
    alert("Hubo un error al generar el PDF. Por favor intente de nuevo.");
  }
};