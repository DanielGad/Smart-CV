import { toCanvas } from 'html-to-image';
import jsPDF from 'jspdf';

export const generatePDF = async (elementId: string, fileName = 'cv.pdf') => {
  const element = document.getElementById(elementId);
  if (!element) throw new Error('Preview element not found');

  if (document.fonts?.ready) {
    await document.fonts.ready;
  }
  await new Promise((r) => setTimeout(r, 200));

  const parent = element.parentElement;
  const originalTransform = parent?.style.transform ?? '';
  if (parent) parent.style.transform = 'none';

  // Capture at 3x for high quality
  const canvas = await toCanvas(element, {
    pixelRatio: 3,
    backgroundColor: '#ffffff',
    width: element.scrollWidth,
    height: element.scrollHeight,
    skipFonts: true,
    style: {
      transform: 'none',
      transformOrigin: 'top left',
      width: '210mm',
    },
  });

  if (parent) parent.style.transform = originalTransform;

  const A4_WIDTH_MM = 210;
  const A4_HEIGHT_MM = 297;
  
  // We add 12mm of margin to the top and bottom of every page
  const MARGIN_MM = 12; 
  const CONTENT_WIDTH_MM = A4_WIDTH_MM - (MARGIN_MM * 2);
  const CONTENT_HEIGHT_MM = A4_HEIGHT_MM - (MARGIN_MM * 2);

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pxPerMm = canvas.width / CONTENT_WIDTH_MM;
  const pageHeightPx = CONTENT_HEIGHT_MM * pxPerMm;

  let yOffset = 0;
  let pageIndex = 0;

  while (yOffset < canvas.height) {
    const remaining = canvas.height - yOffset;
    // Skip tiny slivers at the bottom
    if (remaining < 10) break;

    const sliceHeightPx = Math.min(pageHeightPx, remaining);

    const slice = document.createElement('canvas');
    slice.width = canvas.width;
    slice.height = pageHeightPx; // Always make the slice full A4 height
    
    const ctx = slice.getContext('2d')!;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, slice.width, slice.height);
    
    ctx.drawImage(
      canvas,
      0, yOffset, canvas.width, sliceHeightPx,
      0, 0, canvas.width, sliceHeightPx
    );

    if (pageIndex > 0) pdf.addPage();
    
    // Paste with the 12mm margins
    pdf.addImage(
      slice.toDataURL('image/jpeg', 0.95),
      'JPEG',
      MARGIN_MM,         // X position
      MARGIN_MM,         // Y position
      CONTENT_WIDTH_MM,  // Width
      CONTENT_HEIGHT_MM, // Height
      undefined,
      'FAST'
    );

    yOffset += pageHeightPx;
    pageIndex++;
  }

  pdf.save(fileName);
};