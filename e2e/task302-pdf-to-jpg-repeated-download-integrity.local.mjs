import { test, expect } from "@playwright/test";

async function createSyntheticPdf() {
  const { PDFDocument, StandardFonts, rgb } = await import("pdf-lib");
  const pdf = await PDFDocument.create();
  const font = await pdf.embedFont(StandardFonts.HelveticaBold);
  for (let pageNumber = 1; pageNumber <= 10; pageNumber += 1) {
    const page = pdf.addPage([612, 792]);
    page.drawRectangle({
      x: 0, y: 0, width: 612, height: 792,
      color: rgb(pageNumber / 12, 0.18, 0.72),
    });
    page.drawText(`TASK302_PAGE_MARKER_${pageNumber}`, {
      x: 36, y: 730, size: 20, font, color: rgb(1, 1, 1),
    });
  }
  return Buffer.from(await pdf.save());
}

test("PDF-to-JPG ignores duplicate clicks and page changes while one page export is pending", async ({ page, browserName }) => {
  const writes = [];
  const downloads = [];
  page.on("request", (request) => {
    if (["POST", "PUT", "PATCH"].includes(request.method())) writes.push(request.method());
  });
  page.on("download", (download) => downloads.push(download.suggestedFilename()));

  await page.goto("/pdf-to-jpg", { waitUntil: "networkidle" });
  await page.locator('input[type="file"]').first().setInputFiles({
    name: "TASK302_SYNTHETIC_TEN_PAGES.pdf",
    mimeType: "application/pdf",
    buffer: await createSyntheticPdf(),
  });
  await expect(page.getByRole("heading", { name: "PDF Pages (10)" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Page 1" })).toBeVisible();

  await page.evaluate(() => {
    const state = {
      readStarted: 0,
      releaseRead: null as null | (() => void),
    };
    Object.defineProperty(window, "__task302", { value: state, configurable: true });
    const originalRead = FileReader.prototype.readAsArrayBuffer;
    FileReader.prototype.readAsArrayBuffer = function (blob) {
      if (blob instanceof Blob && blob.type === "application/pdf") {
        state.readStarted += 1;
        state.releaseRead = () => originalRead.call(this, blob);
        return;
      }
      return originalRead.call(this, blob);
    };
  });

  const pageOneCard = page.locator("article").filter({
    has: page.getByRole("heading", { name: "Page 1" }),
  });
  const downloadButton = pageOneCard.getByRole("button", { name: "Download JPG" });
  await downloadButton.click();
  await expect.poll(() => page.evaluate(() => window.__task302.readStarted)).toBe(1);

  // A second click must not start a second renderer or create a duplicate file.
  await downloadButton.click();
  // Page navigation is intentionally attempted while the single export is active.
  await page.getByRole("button", { name: "Next previews" }).click();
  await expect(page.getByRole("heading", { name: "Page 1" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Page 9" })).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => window.__task302.readStarted)).toBe(1);

  const downloadPromise = page.waitForEvent("download");
  await page.evaluate(() => {
    if (!window.__task302.releaseRead) throw new Error("Pending PDF read was not captured");
    window.__task302.releaseRead();
  });
  const download = await downloadPromise;
  downloads.push(download.suggestedFilename());
  expect(download.suggestedFilename()).toBe("kukureku-page-1.jpg");

  await expect.poll(() => page.evaluate(() => window.__task302.readStarted)).toBe(1);
  expect(downloads).toEqual(["kukureku-page-1.jpg"]);
  expect(writes).toEqual([]);
  console.log(JSON.stringify({
    task: 302,
    case: "duplicate-click-and-page-switch-during-pending-single-jpg-export",
    browser: browserName,
    pdfPages: 10,
    fileReadersStarted: 1,
    downloads: downloads.length,
    downloadedFilename: download.suggestedFilename(),
    outboundWriteRequests: writes.length,
    documentBytesLogged: false,
  }));
});
