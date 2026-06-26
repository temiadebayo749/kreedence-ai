type ProgressCallback = (pct: number, phase?: string) => void;

async function loadPdfjs(): Promise<any> {
  const pdfjs: any = await import("pdfjs-dist");
  if (!pdfjs.GlobalWorkerOptions.workerSrc) {
    pdfjs.GlobalWorkerOptions.workerSrc =
      `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
  }
  return pdfjs;
}

async function readPdfTextLayer(pdf: any, onProgress?: ProgressCallback): Promise<string> {
  const pages: string[] = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    if (onProgress) onProgress((i / pdf.numPages) * 30, "Reading PDF text layer");
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const text = content.items
      .map((item: any) => (item && typeof item.str === "string" ? item.str : ""))
      .join(" ");
    pages.push(text);
  }
  return pages.join("\n\n").replace(/[ \t]+/g, " ").trim();
}

async function ocrPdfPages(pdf: any, onProgress?: ProgressCallback): Promise<string> {
  const { createWorker } = await import("tesseract.js");
  if (onProgress) onProgress(35, "Loading OCR engine for scanned PDF");
  const worker = await createWorker("eng");
  try {
    const pages: string[] = [];
    for (let i = 1; i <= pdf.numPages; i++) {
      const pageStart = 40 + ((i - 1) / pdf.numPages) * 55;
      if (onProgress) onProgress(pageStart, `Scanning page ${i} of ${pdf.numPages}`);
      const page = await pdf.getPage(i);
      const viewport = page.getViewport({ scale: 2.0 });
      const canvas = document.createElement("canvas");
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas rendering unavailable.");
      await page.render({ canvasContext: ctx, viewport }).promise;
      const { data } = await worker.recognize(canvas);
      pages.push((data?.text || "").trim());
      canvas.width = 0;
      canvas.height = 0;
    }
    return pages.join("\n\n").trim();
  } finally {
    await worker.terminate();
  }
}

export async function extractPdfText(file: File, onProgress?: ProgressCallback): Promise<string> {
  const pdfjs = await loadPdfjs();
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
  const layerText = await readPdfTextLayer(pdf, onProgress);
  if (layerText.replace(/\s+/g, "").length >= 20) {
    if (onProgress) onProgress(100, "Done");
    return layerText;
  }
  const ocrText = await ocrPdfPages(pdf, onProgress);
  if (!ocrText) throw new Error("PDF appears empty or unreadable.");
  if (onProgress) onProgress(100, "Done");
  return ocrText;
}

export async function extractImageText(file: File, onProgress?: ProgressCallback): Promise<string> {
  const { createWorker } = await import("tesseract.js");
  const worker = await createWorker("eng");
  try {
    const { data } = await worker.recognize(file);
    if (onProgress) onProgress(100, "Done");
    return (data?.text || "").trim();
  } finally {
    await worker.terminate();
  }
}

export async function extractPlainText(file: File): Promise<string> {
  return (await file.text()).trim();
}

function autoClean(raw: string): string {
  const lines = raw.split(/\r?\n/);
  const cleaned = lines
    .map((line) => line.trim())
    .filter((line) => {
      if (line === "") return true;
      if (/^\d{1,3}%$/.test(line)) return false;
      if (/^[\[\]\|\}\{=_~`^*•·]+$/.test(line)) return false;
      if (/^[A-Za-z\[\]\|]$/.test(line)) return false;
      return true;
    })
    .join("\n");
  return cleaned.replace(/\n{3,}/g, "\n\n").trim();
}

export type ExtractResult = { text: string; originalLength: number; truncated: boolean };

export async function extractFile(
  file: File,
  maxChars: number,
  onProgress?: ProgressCallback,
): Promise<ExtractResult> {
  const name = (file.name || "").toLowerCase();
  const type = (file.type || "").toLowerCase();
  let raw: string;

  if (type === "application/pdf" || name.endsWith(".pdf")) {
    raw = await extractPdfText(file, onProgress);
  } else if (type.startsWith("image/") || /\.(png|jpg|jpeg|webp|bmp)$/.test(name)) {
    raw = await extractImageText(file, onProgress);
  } else if (type === "text/plain" || /\.(txt|md)$/.test(name)) {
    raw = await extractPlainText(file);
  } else {
    throw new Error(`Unsupported file type. Use PDF, PNG, JPG, or TXT.`);
  }

  if (!raw) throw new Error("No text could be extracted.");
  const wasOcr =
    type.startsWith("image/") ||
    /\.(png|jpg|jpeg|webp|bmp)$/.test(name) ||
    type === "application/pdf" ||
    name.endsWith(".pdf");
  const finalRaw = wasOcr ? autoClean(raw) : raw;
  if (!finalRaw) throw new Error("No usable text after cleaning.");
  const truncated = finalRaw.length > maxChars;
  return {
    text: truncated ? finalRaw.slice(0, maxChars) : finalRaw,
    originalLength: finalRaw.length,
    truncated,
  };
}
