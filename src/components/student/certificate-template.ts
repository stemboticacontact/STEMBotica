import QRCode from "qrcode";
import { siteConfig } from "@/data/site";

export type CertificateTemplateData = { id: string; student: string; course: string; date: string };

export async function certificateArtwork(data: CertificateTemplateData) {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 800;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Template unavailable");
  ctx.fillStyle = "#f8f6ef";
  ctx.fillRect(0, 0, 1200, 800);
  ctx.strokeStyle = "#183d35";
  ctx.lineWidth = 6;
  ctx.strokeRect(28, 28, 1144, 744);
  ctx.strokeStyle = "#b84708";
  ctx.lineWidth = 2;
  ctx.strokeRect(44, 44, 1112, 712);

  ctx.save();
  ctx.translate(600, 400);
  ctx.rotate(-Math.PI / 9);
  ctx.textAlign = "center";
  ctx.font = "bold 128px sans-serif";
  ctx.fillStyle = "#183d3520";
  ctx.fillText("SAMPLE", 0, 28);
  ctx.restore();

  ctx.textAlign = "center";
  ctx.fillStyle = "#183d35";
  ctx.font = "bold 34px sans-serif";
  ctx.fillText("STEMBotica Learn", 600, 130);
  ctx.font = "bold 53px serif";
  ctx.fillText("Certificate of Completion", 600, 235);
  ctx.font = "22px sans-serif";
  ctx.fillText("This sample recognises", 600, 309);
  ctx.font = "bold 52px serif";
  ctx.fillText(data.student, 600, 384, 960);
  ctx.font = "22px sans-serif";
  ctx.fillText("for completing", 600, 440);
  ctx.font = "bold 32px sans-serif";
  ctx.fillText(data.course, 600, 493, 1000);
  ctx.fillStyle = "#b84708";
  ctx.font = "bold 20px sans-serif";
  ctx.fillText("PREVIEW SAMPLE · NO CREDENTIAL VALUE", 600, 560);
  ctx.fillStyle = "#183d35";
  ctx.font = "19px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("Completed " + data.date, 90, 652);
  ctx.fillText(data.id, 90, 687);

  const qr = await QRCode.toCanvas(
    siteConfig.subdomainUrl + "/verify-certificate/?id=" + encodeURIComponent(data.id),
    { width: 152, margin: 4 },
  );
  ctx.drawImage(qr, 966, 579);
  return canvas;
}

export async function downloadCertificate(canvas: HTMLCanvasElement, id: string) {
  return downloadCertificatePages([canvas], id + "-sample.pdf");
}

export async function downloadCertificatePages(canvases: HTMLCanvasElement[], filename: string) {
  const { PDFDocument } = await import("pdf-lib");
  const doc = await PDFDocument.create();
  doc.setTitle("STEMBotica certificate preview sample");
  for (const canvas of canvases) {
    const page = doc.addPage([720, 480]);
    const image = await doc.embedJpg(canvas.toDataURL("image/jpeg", 0.95));
    page.drawImage(image, { x: 0, y: 0, width: 720, height: 480 });
  }
  const pdf = await doc.save();
  const url = URL.createObjectURL(new Blob([new Uint8Array(pdf)], { type: "application/pdf" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
