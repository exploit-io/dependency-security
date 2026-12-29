import html2canvas from 'html2canvas-pro';
import { jsPDF } from 'jspdf';
import { TranscriptMode, TranscriptSegment } from '../types';
import { TRANSCRIPT_DATA } from '../data/transcriptData';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function toPersianDigits(str: string): string {
  const digits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return str.replace(/\d/g, (d) => digits[Number(d)]);
}

function buildSingleLanguagePageHtml(
  segment: TranscriptSegment,
  lang: 'en' | 'fa',
  pageNum: number,
  totalPages: number
): string {
  const isFa = lang === 'fa';
  const dir = isFa ? 'rtl' : 'ltr';
  const font = isFa
    ? "'Vazirmatn', 'Plus Jakarta Sans', sans-serif"
    : "'Plus Jakarta Sans', system-ui, sans-serif";
  const displayFont = isFa
    ? "'Vazirmatn', sans-serif"
    : "'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif";

  const slideNumStr = isFa ? toPersianDigits(String(segment.slideId)) : String(segment.slideId);
  const totalStr = isFa ? toPersianDigits(String(totalPages)) : String(totalPages);
  const durStr = isFa
    ? `${toPersianDigits(String(segment.durationMin))} دقیقه`
    : `~${segment.durationMin} min`;

  const pointsHtml = segment.coreTalkingPoints[lang]
    .map(
      (pt) => `
      <li style="margin-bottom: 10px; line-height: 1.75; color: #1e293b;">
        ${escapeHtml(pt)}
      </li>`
    )
    .join('');

  return `
    <div dir="${dir}" style="
      width: 794px;
      height: 1123px;
      box-sizing: border-box;
      padding: 52px 56px 46px 56px;
      background: #ffffff;
      color: #0f172a;
      font-family: ${font};
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    ">
      <div>
        <!-- Running Header -->
        <div style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 14px;
          border-bottom: 1px solid #cbd5e1;
          font-size: 11px;
          color: #64748b;
          margin-bottom: 26px;
        ">
          <span>${isFa ? 'متن گفتاری ارائه کلاسی · یو، کریگ‌هد و سمتانی (JMIS 2025)' : 'Spoken Presentation Transcript · Yoo, Craighead & Samtani (JMIS 2025)'}</span>
          <span>${isFa ? `اسلاید ${slideNumStr} از ${totalStr} · ${durStr}` : `Slide ${slideNumStr} of ${totalStr} · ${durStr}`}</span>
        </div>

        <!-- Slide Title -->
        <h1 style="
          font-family: ${displayFont};
          font-size: 23px;
          font-weight: 700;
          color: #0f172a;
          margin: 0 0 22px 0;
          line-height: 1.4;
        ">
          ${escapeHtml(segment.title[lang])}
        </h1>

        <!-- Spoken Narrative -->
        <div style="margin-bottom: 24px;">
          <div style="
            font-size: 11px;
            font-weight: 700;
            color: #1d4ed8;
            margin-bottom: 8px;
          ">
            ${isFa ? 'متن گفتاری اصلی (ارائه در کلاس)' : 'Spoken Classroom Script'}
          </div>
          <p style="
            font-size: 14px;
            line-height: 1.9;
            color: #1e293b;
            margin: 0;
            text-align: justify;
          ">
            ${escapeHtml(segment.opening[lang])}
          </p>
        </div>

        <!-- Live Demo Cue -->
        <div style="
          background: #f0fdfa;
          border: 1px solid #99f6e4;
          border-radius: 10px;
          padding: 16px 18px;
          margin-bottom: 24px;
        ">
          <div style="
            font-size: 11.5px;
            font-weight: 700;
            color: #0f766e;
            margin-bottom: 6px;
          ">
            ${isFa ? 'راهنمای نمایش تعاملی زنده روی اسلاید' : 'Live Interactive Demo Cue'}
          </div>
          <p style="
            font-size: 13px;
            line-height: 1.75;
            color: #134e4a;
            margin: 0;
          ">
            ${escapeHtml(segment.demoCue[lang])}
          </p>
        </div>

        <!-- Key Talking Points -->
        <div style="margin-bottom: 24px;">
          <div style="
            font-size: 11.5px;
            font-weight: 700;
            color: #334155;
            margin-bottom: 10px;
          ">
            ${isFa ? 'نکات کلیدی و اعداد مهم برای تأکید' : 'Key Findings & Numbers to Emphasize'}
          </div>
          <ul style="
            margin: 0;
            padding-${isFa ? 'right' : 'left'}: 20px;
            font-size: 13px;
          ">
            ${pointsHtml}
          </ul>
        </div>

        <!-- Transition -->
        <div style="
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 15px 18px;
        ">
          <div style="
            font-size: 11px;
            font-weight: 700;
            color: #475569;
            margin-bottom: 6px;
          ">
            ${isFa ? 'جمله گذار به بخش بعدی' : 'Spoken Transition'}
          </div>
          <p style="
            font-size: 13px;
            line-height: 1.8;
            color: #334155;
            margin: 0;
            font-style: ${isFa ? 'normal' : 'italic'};
          ">
            "${escapeHtml(segment.transition[lang])}"
          </p>
        </div>
      </div>

      <!-- Footer -->
      <div style="
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-top: 12px;
        border-top: 1px solid #e2e8f0;
        font-size: 10.5px;
        color: #94a3b8;
      ">
        <span>Dependency Network Structure &amp; Security Vulnerabilities in Software Supply Chains (JMIS, 2025)</span>
        <span>${isFa ? `صفحه ${toPersianDigits(String(pageNum))} از ${totalStr}` : `Page ${pageNum} of ${totalPages}`}</span>
      </div>
    </div>
  `;
}

function buildBilingualPageHtml(
  segment: TranscriptSegment,
  pageNum: number,
  totalPages: number
): string {
  const enPoints = segment.coreTalkingPoints.en
    .map((p) => `<li style="margin-bottom: 5px; line-height: 1.5;">${escapeHtml(p)}</li>`)
    .join('');
  const faPoints = segment.coreTalkingPoints.fa
    .map((p) => `<li style="margin-bottom: 6px; line-height: 1.65;">${escapeHtml(p)}</li>`)
    .join('');

  return `
    <div style="
      width: 1123px;
      height: 794px;
      box-sizing: border-box;
      padding: 36px 40px 30px 40px;
      background: #ffffff;
      color: #0f172a;
      font-family: 'Plus Jakarta Sans', 'Vazirmatn', sans-serif;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    ">
      <div>
        <!-- Header -->
        <div style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 10px;
          border-bottom: 1px solid #cbd5e1;
          font-size: 10.5px;
          color: #64748b;
          margin-bottom: 16px;
        ">
          <span>Bilingual Presentation Transcript · Yoo, Craighead &amp; Samtani (JMIS 2025)</span>
          <span dir="rtl" style="font-family: 'Vazirmatn', sans-serif;">متن دوزبانه ارائه کلاسی · اسلاید ${toPersianDigits(String(segment.slideId))} از ${toPersianDigits(String(totalPages))} (${toPersianDigits(String(segment.durationMin))} دقیقه)</span>
        </div>

        <!-- Two-Column EN | FA Split -->
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 28px; align-items: start;">
          <!-- English Column (LTR) -->
          <div dir="ltr" style="font-family: 'Plus Jakarta Sans', sans-serif; border-right: 1px solid #e2e8f0; padding-right: 24px;">
            <h2 style="font-family: 'Bricolage Grotesque', sans-serif; font-size: 16px; font-weight: 700; margin: 0 0 12px 0; color: #0f172a; line-height: 1.3;">
              ${escapeHtml(segment.title.en)}
            </h2>
            <p style="font-size: 11.5px; line-height: 1.65; color: #1e293b; margin: 0 0 12px 0;">
              ${escapeHtml(segment.opening.en)}
            </p>
            <div style="background: #f0fdfa; border: 1px solid #99f6e4; border-radius: 8px; padding: 10px 12px; margin-bottom: 12px;">
              <div style="font-size: 10px; font-weight: 700; color: #0f766e; margin-bottom: 4px;">Live Demo Cue</div>
              <p style="font-size: 11px; line-height: 1.55; color: #134e4a; margin: 0;">${escapeHtml(segment.demoCue.en)}</p>
            </div>
            <div style="font-size: 10px; font-weight: 700; color: #334155; margin-bottom: 5px;">Key Points</div>
            <ul style="margin: 0 0 12px 0; padding-left: 16px; font-size: 10.8px; color: #334155;">
              ${enPoints}
            </ul>
            <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 9px 12px;">
              <div style="font-size: 9.5px; font-weight: 700; color: #475569; margin-bottom: 3px;">Transition</div>
              <p style="font-size: 10.8px; line-height: 1.5; color: #334155; margin: 0; font-style: italic;">"${escapeHtml(segment.transition.en)}"</p>
            </div>
          </div>

          <!-- Persian Column (RTL) -->
          <div dir="rtl" style="font-family: 'Vazirmatn', sans-serif;">
            <h2 style="font-family: 'Vazirmatn', sans-serif; font-size: 15.5px; font-weight: 700; margin: 0 0 12px 0; color: #0f172a; line-height: 1.45;">
              ${escapeHtml(segment.title.fa)}
            </h2>
            <p style="font-size: 11.5px; line-height: 1.8; color: #1e293b; margin: 0 0 12px 0; text-align: justify;">
              ${escapeHtml(segment.opening.fa)}
            </p>
            <div style="background: #f0fdfa; border: 1px solid #99f6e4; border-radius: 8px; padding: 10px 12px; margin-bottom: 12px;">
              <div style="font-size: 10px; font-weight: 700; color: #0f766e; margin-bottom: 4px;">راهنمای نمایش زنده</div>
              <p style="font-size: 11px; line-height: 1.7; color: #134e4a; margin: 0;">${escapeHtml(segment.demoCue.fa)}</p>
            </div>
            <div style="font-size: 10px; font-weight: 700; color: #334155; margin-bottom: 5px;">نکات کلیدی</div>
            <ul style="margin: 0 0 12px 0; padding-right: 16px; font-size: 10.8px; color: #334155;">
              ${faPoints}
            </ul>
            <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 9px 12px;">
              <div style="font-size: 9.5px; font-weight: 700; color: #475569; margin-bottom: 3px;">گذار به اسلاید بعدی</div>
              <p style="font-size: 10.8px; line-height: 1.65; color: #334155; margin: 0;">«${escapeHtml(segment.transition.fa)}»</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div style="
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-top: 8px;
        border-top: 1px solid #e2e8f0;
        font-size: 10px;
        color: #94a3b8;
      ">
        <span>Dependency Network Structure &amp; Security Vulnerabilities in Software Supply Chains (JMIS, 2025)</span>
        <span>Page ${pageNum} / ${totalPages}</span>
      </div>
    </div>
  `;
}

export async function downloadTranscriptPdf(
  mode: TranscriptMode,
  onProgress?: (current: number, total: number) => void
): Promise<void> {
  // Ensure web fonts (especially Vazirmatn for Persian ligatures) are fully loaded
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const isLandscape = mode === 'bilingual';
  const pdf = new jsPDF({
    orientation: isLandscape ? 'landscape' : 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidthMm = isLandscape ? 297 : 210;
  const pageHeightMm = isLandscape ? 210 : 297;

  const host = document.createElement('div');
  host.style.position = 'fixed';
  host.style.left = '-10000px';
  host.style.top = '0';
  host.style.zIndex = '-1';
  host.style.pointerEvents = 'none';
  document.body.appendChild(host);

  try {
    const total = TRANSCRIPT_DATA.length;
    for (let i = 0; i < total; i++) {
      onProgress?.(i + 1, total);
      const seg = TRANSCRIPT_DATA[i];
      host.innerHTML =
        mode === 'bilingual'
          ? buildBilingualPageHtml(seg, i + 1, total)
          : buildSingleLanguagePageHtml(seg, mode, i + 1, total);

      const pageEl = host.firstElementChild as HTMLElement;
      const canvas = await html2canvas(pageEl, {
        scale: 2,
        backgroundColor: '#ffffff',
        useCORS: true,
        logging: false,
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.92);
      if (i > 0) {
        pdf.addPage('a4', isLandscape ? 'landscape' : 'portrait');
      }
      pdf.addImage(imgData, 'JPEG', 0, 0, pageWidthMm, pageHeightMm, undefined, 'FAST');
    }

    const filename =
      mode === 'en'
        ? 'Dependency-Network-Transcript-English.pdf'
        : mode === 'fa'
          ? 'Dependency-Network-Transcript-Persian.pdf'
          : 'Dependency-Network-Transcript-Bilingual.pdf';

    pdf.save(filename);
  } finally {
    document.body.removeChild(host);
  }
}
