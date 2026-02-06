/* ================================
   GT AUTO FILL (FIXED FOREVER)
================================ */

function normalizeGT(value) {
  return value
    .toUpperCase()
    .replace(/\s+/g, "")      // remove spaces
    .replace(/–/g, "-");      // fix dash variants
}

function fillFromGT() {
  const gtInput = document.getElementById("gt");
  const specInput = document.getElementById("spec");

  const rawGT = gtInput.value;
  const gt = normalizeGT(rawGT);

  gtInput.value = gt; // normalize visibly

  if (GT_MASTER[gt]) {
    specInput.value = GT_MASTER[gt];
  } else {
    specInput.value = ""; // clear if not found
  }
}

/* ================================
   LABEL GENERATION
================================ */

function generate() {
  const pages = document.getElementById("pages");
  pages.innerHTML = "";

  const gt = normalizeGT(document.getElementById("gt").value);
  const spec = document.getElementById("spec").value;
  const dateRaw = document.getElementById("prodDate").value;
  const shift = document.getElementById("shift").value.trim();
  const extra = document.getElementById("extra").value.trim();
  const ulcStart = document.getElementById("ulcStart").value.trim();
  const count = parseInt(document.getElementById("count").value, 10);

  if (!gt || !spec || !dateRaw || !ulcStart || !count) {
    alert("Please fill all required fields.");
    return;
  }

  const date = dateRaw.split("-").reverse().join(".");

  let page;
  let labelIndex = 0;

  for (let i = 0; i < count; i++) {

    // 4 labels per 4×4 sheet
    if (labelIndex % 4 === 0) {
      page = document.createElement("div");
      page.className = "page";
      pages.appendChild(page);
    }

    const ulcNum = parseInt(ulcStart.replace("HC", ""), 10) + i;
    const ulc = `HC${ulcNum}`;

    const label = document.createElement("div");
    label.className = "label";

    label.innerHTML = `
      <div class="gt">${gt}</div>
      <div class="spec">${spec}</div>
      <div class="meta">${date} / ${shift}</div>
      <div class="meta">${extra}</div>
      <div class="ulc">${ulc}</div>
      <div class="qr" id="qr-${i}"></div>
    `;

    page.appendChild(label);

    /* EXACT QR FORMAT (MATCHES YOUR REAL LABEL) */
    const qrText = [
      gt,
      spec,
      `${date}/${shift}`,
      extra,
      ulc
    ].join("\n");

    new QRCode(document.getElementById(`qr-${i}`), {
      text: qrText,
      width: 72,
      height: 72,
      correctLevel: QRCode.CorrectLevel.H
    });

    labelIndex++;
  }
}
