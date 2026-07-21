/**
 * downloadUtils.js
 * Shared download helpers for Compliance Reports and Test Scripts.
 * Supports Word (.docx), PDF (.pdf), and Excel (.xlsx) formats.
 *
 * Dependencies (must be installed):
 *   docx            — Word document generation
 *   jspdf           — PDF generation
 *   jspdf-autotable — PDF table plugin
 *   xlsx            — Excel workbook generation
 */

import {
  Document, Packer, Paragraph, Table, TableRow, TableCell,
  TextRun, HeadingLevel, AlignmentType, WidthType, BorderStyle,
  ShadingType,
} from 'docx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';

// ---------------------------------------------------------------------------
// Shared helpers
// ---------------------------------------------------------------------------

function todayString() {
  return new Date().toLocaleDateString('en-GB', {
    day: '2-digit', month: 'long', year: 'numeric',
  });
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function severityColour(severity) {
  switch ((severity || '').toLowerCase()) {
    case 'critical': return 'DA1E28';
    case 'major':    return 'FF832B';
    case 'minor':    return 'B28500';
    default:         return '525252';
  }
}

// ---------------------------------------------------------------------------
// WORD — Compliance Findings Report
// ---------------------------------------------------------------------------

export async function downloadComplianceWord(findings, regulations, profile) {
  const date = todayString();
  const counts = {
    Critical: findings.filter((f) => f.severity === 'Critical').length,
    Major:    findings.filter((f) => f.severity === 'Major').length,
    Minor:    findings.filter((f) => f.severity === 'Minor').length,
  };

  const makeBorderStyle = () => ({
    top:    { style: BorderStyle.SINGLE, size: 1, color: 'E0E0E0' },
    bottom: { style: BorderStyle.SINGLE, size: 1, color: 'E0E0E0' },
    left:   { style: BorderStyle.SINGLE, size: 1, color: 'E0E0E0' },
    right:  { style: BorderStyle.SINGLE, size: 1, color: 'E0E0E0' },
  });

  const headerCell = (text) => new TableCell({
    shading: { type: ShadingType.SOLID, color: 'F4F4F4' },
    borders: makeBorderStyle(),
    children: [new Paragraph({
      children: [new TextRun({ text, bold: true, size: 20, color: '161616' })],
    })],
  });

  const bodyCell = (text, color) => new TableCell({
    borders: makeBorderStyle(),
    children: [new Paragraph({
      children: [new TextRun({ text: String(text || ''), size: 20, color: color || '161616' })],
    })],
  });

  // Summary statistics table
  const summaryTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({ children: [headerCell('Severity'), headerCell('Count')] }),
      new TableRow({ children: [bodyCell('Critical', 'DA1E28'), bodyCell(String(counts.Critical))] }),
      new TableRow({ children: [bodyCell('Major', 'FF832B'),   bodyCell(String(counts.Major))] }),
      new TableRow({ children: [bodyCell('Minor', 'B28500'),   bodyCell(String(counts.Minor))] }),
      new TableRow({ children: [headerCell('Total'),           headerCell(String(findings.length))] }),
    ],
  });

  // Profile table
  const profileRows = profile ? [
    new TableRow({ children: [headerCell('Field'), headerCell('Value')] }),
    ...[
      ['Company',        profile.company_name || ''],
      ['Location',       profile.company_location || ''],
      ['Product Type',   profile.product_type || ''],
      ['GAMP5 Category', profile.gamp5_category || ''],
      ['Target Markets', (profile.target_markets || []).join(', ')],
      ['Regulations',    (regulations || []).join(', ')],
    ].map(([k, v]) => new TableRow({ children: [bodyCell(k, '525252'), bodyCell(v)] })),
  ] : [];

  const profileTable = profileRows.length
    ? new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, rows: profileRows })
    : null;

  // Findings by severity section
  const findingsSections = [];
  ['Critical', 'Major', 'Minor'].forEach((sev) => {
    const sevFindings = findings.filter((f) => f.severity === sev);
    if (!sevFindings.length) return;

    findingsSections.push(
      new Paragraph({ text: `${sev} Findings (${sevFindings.length})`, heading: HeadingLevel.HEADING_2 }),
    );

    sevFindings.forEach((f, i) => {
      findingsSections.push(
        new Paragraph({
          children: [new TextRun({
            text: `${i + 1}. ${f.title || f.description || `Finding ${i + 1}`}`,
            bold: true, size: 22, color: severityColour(sev),
          })],
          spacing: { before: 160 },
        }),
      );
      if (f.description && f.description !== f.title) {
        findingsSections.push(new Paragraph({
          children: [new TextRun({ text: f.description, size: 20 })],
        }));
      }
      if (f.citation) {
        findingsSections.push(new Paragraph({
          children: [
            new TextRun({ text: 'Regulatory Citation: ', bold: true, size: 20 }),
            new TextRun({ text: f.citation, size: 20, color: '0043CE' }),
          ],
        }));
      }
      if (f.alcoa) {
        findingsSections.push(new Paragraph({
          children: [
            new TextRun({ text: 'ALCOA+ Principle: ', bold: true, size: 20 }),
            new TextRun({ text: f.alcoa, size: 20 }),
          ],
        }));
      }
      if (f.recommendation) {
        findingsSections.push(new Paragraph({
          children: [
            new TextRun({ text: 'Recommendation: ', bold: true, size: 20 }),
            new TextRun({ text: f.recommendation, size: 20 }),
          ],
        }));
      }
    });
  });

  const children = [
    // Title
    new Paragraph({
      children: [new TextRun({ text: 'Compliance Review Report', bold: true, size: 48, color: '161616' })],
      heading: HeadingLevel.TITLE,
      alignment: AlignmentType.LEFT,
    }),
    new Paragraph({
      children: [new TextRun({ text: `Generated: ${date}`, size: 22, color: '525252' })],
      spacing: { after: 200 },
    }),

    // Validator Profile
    new Paragraph({ text: '1. Validator Profile', heading: HeadingLevel.HEADING_1 }),
    ...(profileTable ? [profileTable] : [
      new Paragraph({ children: [new TextRun({ text: 'No profile data provided.', size: 20 })] }),
    ]),

    // Summary
    new Paragraph({ text: '2. Findings Summary', heading: HeadingLevel.HEADING_1, spacing: { before: 300 } }),
    summaryTable,

    // Findings
    new Paragraph({ text: '3. Detailed Findings', heading: HeadingLevel.HEADING_1, spacing: { before: 300 } }),
    ...findingsSections,
  ];

  const doc = new Document({ sections: [{ children }] });
  const buffer = await Packer.toBlob(doc);
  triggerDownload(buffer, 'compliance-review-report.docx');
}

// ---------------------------------------------------------------------------
// PDF — Compliance Findings Report
// ---------------------------------------------------------------------------

export function downloadCompliancePDF(findings, regulations, profile) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const date = todayString();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 15;

  // Header bar
  doc.setFillColor(0, 67, 206);
  doc.rect(0, 0, pageWidth, 18, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('Global Pharma Solutions Ltd — CSV Validation Assistant', margin, 12);

  // Title
  doc.setTextColor(22, 22, 22);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('Compliance Review Report', margin, 32);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(82, 82, 82);
  doc.text(`Generated: ${date}`, margin, 40);
  doc.text(`Regulations: ${(regulations || []).join(', ')}`, margin, 46);

  let y = 56;

  // Profile summary
  if (profile) {
    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(22, 22, 22);
    doc.text('Validator Profile', margin, y);
    y += 6;

    autoTable(doc, {
      startY: y,
      margin: { left: margin, right: margin },
      head: [['Field', 'Value']],
      body: [
        ['Company',        profile.company_name || ''],
        ['Location',       profile.company_location || ''],
        ['Product Type',   profile.product_type || ''],
        ['GAMP5 Category', profile.gamp5_category || ''],
        ['Target Markets', (profile.target_markets || []).join(', ')],
      ],
      headStyles: { fillColor: [244, 244, 244], textColor: [22, 22, 22], fontStyle: 'bold', fontSize: 9 },
      bodyStyles: { fontSize: 9, textColor: [22, 22, 22] },
      columnStyles: { 0: { cellWidth: 40, fontStyle: 'bold', textColor: [82, 82, 82] } },
      theme: 'grid',
    });
    y = doc.lastAutoTable.finalY + 10;
  }

  // Statistics
  const counts = {
    Critical: findings.filter((f) => f.severity === 'Critical').length,
    Major:    findings.filter((f) => f.severity === 'Major').length,
    Minor:    findings.filter((f) => f.severity === 'Minor').length,
  };

  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(22, 22, 22);
  doc.text('Findings Summary', margin, y);
  y += 6;

  autoTable(doc, {
    startY: y,
    margin: { left: margin, right: margin },
    head: [['Severity', 'Count']],
    body: [
      ['Critical', counts.Critical],
      ['Major',    counts.Major],
      ['Minor',    counts.Minor],
      ['Total',    findings.length],
    ],
    headStyles: { fillColor: [244, 244, 244], textColor: [22, 22, 22], fontStyle: 'bold', fontSize: 9 },
    bodyStyles: { fontSize: 9 },
    didDrawCell: (data) => {
      if (data.section === 'body' && data.column.index === 0) {
        const colours = { Critical: [218, 30, 40], Major: [255, 131, 43], Minor: [178, 133, 0] };
        const val = String(data.cell.raw);
        if (colours[val]) {
          doc.setTextColor(...colours[val]);
          doc.setFont('helvetica', 'bold');
          doc.text(val, data.cell.x + 2, data.cell.y + data.cell.height / 2 + 1);
          doc.setTextColor(22, 22, 22);
          doc.setFont('helvetica', 'normal');
        }
      }
    },
    theme: 'grid',
  });
  y = doc.lastAutoTable.finalY + 10;

  // Findings table
  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(22, 22, 22);
  doc.text('Detailed Findings', margin, y);
  y += 6;

  const tableBody = findings.map((f, i) => [
    `F-${String(i + 1).padStart(3, '0')}`,
    f.title || f.description || `Finding ${i + 1}`,
    f.citation || '',
    f.severity || '',
    f.recommendation || '',
  ]);

  autoTable(doc, {
    startY: y,
    margin: { left: margin, right: margin },
    head: [['ID', 'Finding', 'Regulation', 'Severity', 'Recommendation']],
    body: tableBody,
    headStyles: { fillColor: [0, 67, 206], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8 },
    bodyStyles: { fontSize: 8, textColor: [22, 22, 22], valign: 'top' },
    columnStyles: {
      0: { cellWidth: 14 },
      1: { cellWidth: 42 },
      2: { cellWidth: 30 },
      3: { cellWidth: 18 },
      4: { cellWidth: 'auto' },
    },
    didDrawCell: (data) => {
      if (data.section === 'body' && data.column.index === 3) {
        const colours = {
          Critical: [218, 30, 40], Major: [255, 131, 43], Minor: [178, 133, 0],
        };
        const val = String(data.cell.raw);
        if (colours[val]) {
          doc.setTextColor(...colours[val]);
          doc.setFont('helvetica', 'bold');
          doc.text(val, data.cell.x + 1, data.cell.y + data.cell.height / 2 + 1);
          doc.setTextColor(22, 22, 22);
          doc.setFont('helvetica', 'normal');
        }
      }
    },
    theme: 'striped',
    didDrawPage: (data) => {
      // Footer with page numbers
      const pageCount = doc.internal.getNumberOfPages();
      doc.setFontSize(8);
      doc.setTextColor(82, 82, 82);
      doc.text(
        `Page ${data.pageNumber} of ${pageCount}  |  ${date}  |  Pharma CSV Validator`,
        margin,
        doc.internal.pageSize.getHeight() - 8,
      );
    },
  });

  doc.save('compliance-review-report.pdf');
}

// ---------------------------------------------------------------------------
// EXCEL — Compliance Findings Report
// ---------------------------------------------------------------------------

export function downloadComplianceExcel(findings, regulations, profile, scriptsByType) {
  const wb = XLSX.utils.book_new();
  const date = todayString();

  // --- Sheet 1: Summary ---
  const counts = {
    Critical: findings.filter((f) => f.severity === 'Critical').length,
    Major:    findings.filter((f) => f.severity === 'Major').length,
    Minor:    findings.filter((f) => f.severity === 'Minor').length,
  };

  const summaryData = [
    ['Compliance Review Report'],
    [`Generated: ${date}`],
    [],
    ['FINDINGS SUMMARY'],
    ['Severity', 'Count'],
    ['Critical', counts.Critical],
    ['Major',    counts.Major],
    ['Minor',    counts.Minor],
    ['Total',    findings.length],
    [],
    ['VALIDATOR PROFILE'],
    ['Field', 'Value'],
    ['Company',         profile?.company_name || ''],
    ['Location',        profile?.company_location || ''],
    ['Product Type',    profile?.product_type || ''],
    ['GAMP5 Category',  profile?.gamp5_category || ''],
    ['Target Markets',  (profile?.target_markets || []).join(', ')],
    ['Regulations',     (regulations || []).join(', ')],
  ];

  const wsSummary = XLSX.utils.aoa_to_sheet(summaryData);
  wsSummary['!cols'] = [{ wch: 24 }, { wch: 40 }];
  XLSX.utils.book_append_sheet(wb, wsSummary, 'Summary');

  // --- Sheet 2: All Findings ---
  const findingsHeader = ['ID', 'Title', 'Description', 'Regulation', 'Section', 'Severity', 'ALCOA+ Principle', 'Recommendation'];
  const findingsRows = findings.map((f, i) => [
    `F-${String(i + 1).padStart(3, '0')}`,
    f.title || '',
    f.description || '',
    f.citation || '',
    f.section || '',
    f.severity || '',
    f.alcoa || '',
    f.recommendation || '',
  ]);

  const wsFindings = XLSX.utils.aoa_to_sheet([findingsHeader, ...findingsRows]);
  wsFindings['!cols'] = [
    { wch: 8 }, { wch: 36 }, { wch: 48 },
    { wch: 24 }, { wch: 16 }, { wch: 12 },
    { wch: 20 }, { wch: 48 },
  ];
  XLSX.utils.book_append_sheet(wb, wsFindings, 'All Findings');

  // --- Sheet 3: Test Scripts (if any) ---
  const allScripts = [
    ...((scriptsByType?.IQ)  || []).map((s) => ({ ...s, type: 'IQ' })),
    ...((scriptsByType?.OQ)  || []).map((s) => ({ ...s, type: 'OQ' })),
    ...((scriptsByType?.UAT) || []).map((s) => ({ ...s, type: 'UAT' })),
  ];

  const scriptHeader = ['Script ID', 'Type', 'Title', 'Objective', 'Regulatory Basis', 'Risk Level', 'Steps (count)', 'Evidence'];
  const scriptRows = allScripts.map((s) => [
    s.id || '',
    s.type || '',
    s.title || '',
    s.objective || '',
    s.regulatoryBasis || '',
    s.riskLevel || '',
    (s.steps || []).length,
    s.evidence || '',
  ]);

  const wsScripts = XLSX.utils.aoa_to_sheet([scriptHeader, ...scriptRows]);
  wsScripts['!cols'] = [
    { wch: 12 }, { wch: 8 }, { wch: 36 }, { wch: 48 },
    { wch: 24 }, { wch: 12 }, { wch: 14 }, { wch: 40 },
  ];
  XLSX.utils.book_append_sheet(wb, wsScripts, 'Test Scripts');

  XLSX.writeFile(wb, 'compliance-review-report.xlsx');
}

// ---------------------------------------------------------------------------
// WORD — Test Scripts
// ---------------------------------------------------------------------------

export async function downloadTestScriptsWord(scriptsByType, activeTab) {
  const date = todayString();
  const scripts = activeTab
    ? (scriptsByType[activeTab] || [])
    : [
        ...((scriptsByType?.IQ)  || []).map((s) => ({ ...s, _type: 'IQ' })),
        ...((scriptsByType?.OQ)  || []).map((s) => ({ ...s, _type: 'OQ' })),
        ...((scriptsByType?.UAT) || []).map((s) => ({ ...s, _type: 'UAT' })),
      ];

  const label = activeTab || 'All';

  const makeBorderStyle = () => ({
    top:    { style: BorderStyle.SINGLE, size: 1, color: 'E0E0E0' },
    bottom: { style: BorderStyle.SINGLE, size: 1, color: 'E0E0E0' },
    left:   { style: BorderStyle.SINGLE, size: 1, color: 'E0E0E0' },
    right:  { style: BorderStyle.SINGLE, size: 1, color: 'E0E0E0' },
  });

  const headerCell = (text) => new TableCell({
    shading: { type: ShadingType.SOLID, color: 'F4F4F4' },
    borders: makeBorderStyle(),
    children: [new Paragraph({
      children: [new TextRun({ text, bold: true, size: 20 })],
    })],
  });

  const bodyCell = (text) => new TableCell({
    borders: makeBorderStyle(),
    children: [new Paragraph({
      children: [new TextRun({ text: String(text || ''), size: 19 })],
    })],
  });

  const scriptSections = [];
  scripts.forEach((script, idx) => {
    scriptSections.push(
      new Paragraph({
        children: [new TextRun({
          text: `${script.id || `${label}-${String(idx + 1).padStart(3, '0')}`}  ${script.title || ''}`,
          bold: true, size: 26, color: '0043CE',
        })],
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 280 },
      }),
    );

    if (script.objective) {
      scriptSections.push(new Paragraph({
        children: [
          new TextRun({ text: 'Objective: ', bold: true, size: 20 }),
          new TextRun({ text: script.objective, size: 20 }),
        ],
      }));
    }
    if (script.regulatoryBasis) {
      scriptSections.push(new Paragraph({
        children: [
          new TextRun({ text: 'Regulatory Basis: ', bold: true, size: 20 }),
          new TextRun({ text: script.regulatoryBasis, size: 20, color: '0043CE' }),
        ],
      }));
    }
    if (script.riskLevel) {
      scriptSections.push(new Paragraph({
        children: [
          new TextRun({ text: 'Risk Level: ', bold: true, size: 20 }),
          new TextRun({ text: script.riskLevel, size: 20 }),
        ],
      }));
    }

    if (script.steps && script.steps.length > 0) {
      scriptSections.push(new Paragraph({
        children: [new TextRun({ text: 'Test Procedure', bold: true, size: 20 })],
        spacing: { before: 120 },
      }));

      const stepTable = new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          new TableRow({ children: [headerCell('Step'), headerCell('Action'), headerCell('Expected Result')] }),
          ...script.steps.map((step, si) =>
            new TableRow({ children: [bodyCell(si + 1), bodyCell(step.action), bodyCell(step.expected)] })
          ),
        ],
      });
      scriptSections.push(stepTable);
    }

    if (script.evidence) {
      scriptSections.push(new Paragraph({
        children: [
          new TextRun({ text: 'Evidence to Capture: ', bold: true, size: 20 }),
          new TextRun({ text: script.evidence, size: 20 }),
        ],
        spacing: { before: 80 },
      }));
    }
  });

  const doc = new Document({
    sections: [{
      children: [
        new Paragraph({
          children: [new TextRun({ text: `${label} Test Scripts`, bold: true, size: 48 })],
          heading: HeadingLevel.TITLE,
        }),
        new Paragraph({
          children: [new TextRun({ text: `Generated: ${date}`, size: 22, color: '525252' })],
          spacing: { after: 200 },
        }),
        ...scriptSections,
      ],
    }],
  });

  const blob = await Packer.toBlob(doc);
  triggerDownload(blob, `${label.toLowerCase()}-test-scripts.docx`);
}

// ---------------------------------------------------------------------------
// PDF — Test Scripts
// ---------------------------------------------------------------------------

export function downloadTestScriptsPDF(scriptsByType, activeTab) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const date = todayString();
  const margin = 15;
  const pageWidth = doc.internal.pageSize.getWidth();
  const label = activeTab || 'All';

  const scripts = activeTab
    ? (scriptsByType[activeTab] || [])
    : [
        ...((scriptsByType?.IQ)  || []).map((s) => ({ ...s, _type: 'IQ' })),
        ...((scriptsByType?.OQ)  || []).map((s) => ({ ...s, _type: 'OQ' })),
        ...((scriptsByType?.UAT) || []).map((s) => ({ ...s, _type: 'UAT' })),
      ];

  // Header bar
  doc.setFillColor(0, 67, 206);
  doc.rect(0, 0, pageWidth, 18, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('Global Pharma Solutions Ltd — CSV Validation Assistant', margin, 12);

  doc.setTextColor(22, 22, 22);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text(`${label} Test Scripts`, margin, 30);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(82, 82, 82);
  doc.text(`Generated: ${date}  |  ${scripts.length} script(s)`, margin, 38);

  let y = 48;

  scripts.forEach((script, idx) => {
    if (y > 250) { doc.addPage(); y = 20; }

    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(0, 67, 206);
    const id = script.id || `${label}-${String(idx + 1).padStart(3, '0')}`;
    doc.text(`${id}  ${script.title || ''}`, margin, y);
    y += 6;

    if (script.regulatoryBasis || script.riskLevel) {
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(82, 82, 82);
      doc.text(
        [script.regulatoryBasis, script.riskLevel].filter(Boolean).join('  |  '),
        margin, y,
      );
      y += 5;
    }

    if (script.objective) {
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(22, 22, 22);
      const lines = doc.splitTextToSize(`Objective: ${script.objective}`, pageWidth - margin * 2);
      doc.text(lines, margin, y);
      y += lines.length * 4 + 2;
    }

    if (script.steps && script.steps.length > 0) {
      autoTable(doc, {
        startY: y,
        margin: { left: margin, right: margin },
        head: [['Step', 'Action', 'Expected Result']],
        body: script.steps.map((s, si) => [si + 1, s.action, s.expected]),
        headStyles: { fillColor: [244, 244, 244], textColor: [22, 22, 22], fontStyle: 'bold', fontSize: 8 },
        bodyStyles: { fontSize: 8, valign: 'top' },
        columnStyles: { 0: { cellWidth: 10 }, 1: { cellWidth: 70 }, 2: { cellWidth: 'auto' } },
        theme: 'grid',
        didDrawPage: (data) => {
          const pageCount = doc.internal.getNumberOfPages();
          doc.setFontSize(8);
          doc.setTextColor(82, 82, 82);
          doc.text(
            `Page ${data.pageNumber} of ${pageCount}  |  ${date}`,
            margin,
            doc.internal.pageSize.getHeight() - 8,
          );
        },
      });
      y = doc.lastAutoTable.finalY + 8;
    }

    if (script.evidence) {
      if (y > 260) { doc.addPage(); y = 20; }
      doc.setFontSize(9);
      doc.setTextColor(82, 82, 82);
      const lines = doc.splitTextToSize(`Evidence: ${script.evidence}`, pageWidth - margin * 2);
      doc.text(lines, margin, y);
      y += lines.length * 4 + 6;
    }

    y += 4;
  });

  doc.save(`${label.toLowerCase()}-test-scripts.pdf`);
}

// ---------------------------------------------------------------------------
// EXCEL — Test Scripts
// ---------------------------------------------------------------------------

export function downloadTestScriptsExcel(scriptsByType, activeTab) {
  const wb = XLSX.utils.book_new();
  const label = activeTab || 'All';
  const date = todayString();

  const tabs = activeTab ? [activeTab] : ['IQ', 'OQ', 'UAT'];

  // Summary sheet
  const allScripts = tabs.flatMap((t) =>
    (scriptsByType[t] || []).map((s) => ({ ...s, _type: t }))
  );

  const summaryData = [
    [`${label} Test Scripts Export`],
    [`Generated: ${date}`],
    [],
    ['Type', 'Script Count'],
    ...tabs.map((t) => [t, (scriptsByType[t] || []).length]),
    ['Total', allScripts.length],
  ];
  const wsSummary = XLSX.utils.aoa_to_sheet(summaryData);
  wsSummary['!cols'] = [{ wch: 16 }, { wch: 16 }];
  XLSX.utils.book_append_sheet(wb, wsSummary, 'Summary');

  // One sheet per type (or just the active tab)
  tabs.forEach((t) => {
    const scripts = scriptsByType[t] || [];
    if (!scripts.length) return;

    const header = ['Script ID', 'Title', 'Objective', 'Regulatory Basis', 'Risk Level', 'Steps (count)', 'Evidence'];
    const rows = scripts.map((s) => [
      s.id || '',
      s.title || '',
      s.objective || '',
      s.regulatoryBasis || '',
      s.riskLevel || '',
      (s.steps || []).length,
      s.evidence || '',
    ]);
    const ws = XLSX.utils.aoa_to_sheet([header, ...rows]);
    ws['!cols'] = [
      { wch: 14 }, { wch: 36 }, { wch: 48 },
      { wch: 24 }, { wch: 12 }, { wch: 14 }, { wch: 40 },
    ];
    XLSX.utils.book_append_sheet(wb, ws, `${t} Scripts`);
  });

  XLSX.writeFile(wb, `${label.toLowerCase()}-test-scripts.xlsx`);
}
