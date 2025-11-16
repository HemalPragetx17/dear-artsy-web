"use client";

import React, { useEffect, useState } from 'react';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import './custom.css';

interface PdfPreviewProps {
  file: string | File;
}

type PDFModule = {
  Document: any;
  Page: any;
  pdfjs: any;
};

const PdfPreview: React.FC<PdfPreviewProps> = ({ file }) => {
  const [pdfModule, setPdfModule] = useState<PDFModule | null>(null);

  useEffect(() => {
    let mounted = true;

    (async () => {
      // Dynamically import react-pdf only on the client to avoid SSR evaluation
      const mod = await import('react-pdf');
      if (!mounted) return;

      const { pdfjs, Document, Page } = mod as PDFModule;

      // Configure worker on the client
      try {
        pdfjs.GlobalWorkerOptions.workerSrc = new URL(
          'pdfjs-dist/build/pdf.worker.min.mjs',
          import.meta.url,
        ).toString();
      } catch (e) {
        // swallow errors during worker setup so the app doesn't crash
        // (e.g., in some build environments import.meta.url may not be available)
        // eslint-disable-next-line no-console
        console.warn('Could not set pdfjs workerSrc', e);
      }

      setPdfModule({ Document, Page, pdfjs });
    })();

    return () => {
      mounted = false;
    };
  }, []);

  if (!pdfModule) return null;

  const { Document, Page } = pdfModule;

  return (
    <Document file={file} className="document-container">
      <Page pageNumber={1} className="document-container-page" />
    </Document>
  );
};

export default PdfPreview;