import React, { useState, useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import './ComplianceResults.css';
import {
  downloadComplianceWord,
  downloadCompliancePDF,
  downloadComplianceExcel,
} from '../../api/downloadUtils';

// ---------------------------------------------------------------------------
// Markdown response parser
// ---------------------------------------------------------------------------

const parseMarkdownResponse = (text) => {
  const summary = {
    critical: parseInt(
      (text.match(/Critical Gaps Found:\s*(\d+)/) || ['', '0'])[1]
    ),
    major: parseInt(
      (text.match(/Major Gaps Found:\s*(\d+)/) || ['', '0'])[1]
    ),
    minor: parseInt(
      (text.match(/Minor Gaps Found:\s*(\d+)/) || ['', '0'])[1]
    ),
  };

  const findings = [];
  const findingRegex = /\*\*(F-\d+):\s*([^*]+?)\*\*/g;
  let match;
  const positions = [];
  while ((match = findingRegex.exec(text)) !== null) {
    positions.push({
      id:    match[1],
      title: match[2].trim(),
      start: match.index,
      end:   match.index + match[0].length,
    });
  }

  positions.forEach((pos, i) => {
    const nextStart = positions[i + 1] ? positions[i + 1].start : text.length;
    const block = text.substring(pos.end, nextStart);

    const getField = (label) => {
      const regex = new RegExp(`- ${label}:\\s*(.+?)(?=\\n-|\\n\\n|$)`, 's');
      const m = block.match(regex);
      return m ? m[1].trim() : '';
    };

    const severityMatch = block.match(/Severity:\s*(Critical|Major|Minor)/i);

    findings.push({
      id:             pos.id,
      title:          pos.title,
      severity:       severityMatch ? severityMatch[1] : 'Major',
      citation:       getField('Regulation') || getField('EU Annex'),
      alcoa:          getField('ALCOA\\+ Principle'),
      description:    getField('Issue'),
      recommendation: getField('Recommendation'),
    });
  });

  const recsMatch = text.match(
    /## Priority Recommendations\n([\s\S]+?)(?=\n##|$)/
  );
  const recommendations = recsMatch
    ? recsMatch[1]
        .split('\n')
        .filter((l) => l.match(/^\d+\./))
        .map((l) => l.replace(/^\d+\.\s*/, '').trim())
    : [];

  return { summary, findings, recommendations };
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

/**
 * ComplianceResults
 *
 * Accepts either:
 *   • rawResponse {string}  — markdown text from the AI (auto-parsed)
 *   • findings    {Array}   — pre-parsed array of finding objects (legacy)
 *
 * @param {string}  rawResponse      - Raw markdown string from the AI agent.
 * @param {Array}   findings         - Pre-parsed findings array (legacy / override).
 * @param {Array}   regulations      - Applied regulation strings (legacy / override).
 * @param {Object}  validatorProfile - Profile for download report headers.
 * @param {Object}  scriptsByType    - { IQ, OQ, UAT } for Excel Sheet 3.
 */
function ComplianceResults({
  rawResponse      = '',
  findings:        propFindings    = [],
  regulations:     propRegulations = [],
  validatorProfile = null,
  scriptsByType    = {},
}) {
  const [filter,      setFilter]      = useState('All');
  const [expanded,    setExpanded]    = useState({});
  const [downloading, setDownloading] = useState('');

  // Parse markdown response (memoised — only re-runs when rawResponse changes)
  const parsed = useMemo(() => {
    if (rawResponse) return parseMarkdownResponse(rawResponse);
    return { summary: {}, findings: [], recommendations: [] };
  }, [rawResponse]);

  // Prefer parsed results; fall back to explicit props
  const findings        = (rawResponse && parsed.findings.length > 0) ? parsed.findings      : propFindings;
  const regulations     = (rawResponse && parsed.findings.length > 0) ? propRegulations      : propRegulations;
  const recommendations = parsed.recommendations || [];

  // If we have a rawResponse but parsing yielded nothing → markdown fallback
  const showMarkdownFallback = rawResponse && parsed.findings.length === 0 && propFindings.length === 0;

  const counts = {
    Critical: findings.filter((f) => f.severity === 'Critical').length,
    Major:    findings.filter((f) => f.severity === 'Major').length,
    Minor:    findings.filter((f) => f.severity === 'Minor').length,
  };

  const filtered =
    filter === 'All' ? findings : findings.filter((f) => f.severity === filter);

  const toggleExpand = (i) =>
    setExpanded((prev) => ({ ...prev, [i]: !prev[i] }));

  // ── Download handlers ──────────────────────────────────────────────────────
  const handleWord = async () => {
    setDownloading('word');
    try { await downloadComplianceWord(findings, regulations, validatorProfile); }
    finally { setDownloading(''); }
  };
  const handlePDF = () => {
    setDownloading('pdf');
    try { downloadCompliancePDF(findings, regulations, validatorProfile); }
    finally { setDownloading(''); }
  };
  const handleExcel = () => {
    setDownloading('excel');
    try { downloadComplianceExcel(findings, regulations, validatorProfile, scriptsByType); }
    finally { setDownloading(''); }
  };

  // ── Empty state ────────────────────────────────────────────────────────────
  if (!rawResponse && findings.length === 0) {
    return (
      <div className="cr-card">
        <div className="cr-title">Compliance Analysis Results</div>
        <div className="cr-empty">
          No findings yet. Complete validation analysis to see compliance results here.
        </div>
      </div>
    );
  }

  // ── Markdown fallback (parsing failed) ────────────────────────────────────
  if (showMarkdownFallback) {
    return (
      <div className="cr-card">
        <div className="cr-title">Compliance Analysis Results</div>
        <div className="cr-markdown-body">
          <ReactMarkdown>{rawResponse}</ReactMarkdown>
        </div>
      </div>
    );
  }

  // ── Structured view ───────────────────────────────────────────────────────
  return (
    <div className="cr-card">
      {/* Header */}
      <div className="cr-header">
        <div>
          <div className="cr-title">Compliance Analysis Results</div>
          {regulations.length > 0 && (
            <div className="cr-badges">
              {regulations.map((r) => <span key={r} className="cr-badge">{r}</span>)}
            </div>
          )}
          <div style={{ fontSize: 13, color: '#525252', marginTop: 6 }}>
            {findings.length} finding{findings.length !== 1 ? 's' : ''} identified
          </div>
        </div>
      </div>

      {/* Summary counts */}
      <div className="cr-summary">
        {['Critical', 'Major', 'Minor'].map((sev) => (
          <div key={sev} className={`cr-count-card cr-count-card--${sev}`}>
            <div className="cr-count-num">{counts[sev]}</div>
            <div className="cr-count-label">{sev} Findings</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="cr-filters">
        {['All', 'Critical', 'Major', 'Minor'].map((f) => (
          <button
            key={f}
            className={`cr-filter-btn${filter === f ? ' cr-filter-btn--active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}{f !== 'All' ? ` (${counts[f]})` : ''}
          </button>
        ))}
      </div>

      {/* Findings list */}
      <div className="cr-findings">
        {filtered.map((finding, i) => (
          <div key={finding.id || i} className="cr-finding">
            <div className="cr-finding-header" onClick={() => toggleExpand(i)}>
              {finding.id && (
                <span className="cr-finding-id">{finding.id}</span>
              )}
              <span className={`cr-sev cr-sev--${finding.severity}`}>
                {finding.severity}
              </span>
              <span className="cr-finding-title">
                {finding.title || finding.description || `Finding ${i + 1}`}
              </span>
              <span className="cr-toggle">{expanded[i] ? '▲' : '▼'}</span>
            </div>

            {expanded[i] && (
              <div className="cr-finding-body">
                {finding.description && finding.description !== finding.title && (
                  <div className="cr-detail-row">
                    <div className="cr-detail-label">Issue</div>
                    <div>{finding.description}</div>
                  </div>
                )}
                {finding.citation && (
                  <div className="cr-detail-row">
                    <div className="cr-detail-label">Regulatory Citation</div>
                    <span className="cr-citation">{finding.citation}</span>
                  </div>
                )}
                {finding.alcoa && (
                  <div className="cr-detail-row">
                    <div className="cr-detail-label">ALCOA+ Principle</div>
                    <span className="cr-alcoa">{finding.alcoa}</span>
                  </div>
                )}
                {finding.recommendation && (
                  <div className="cr-detail-row">
                    <div className="cr-detail-label">Recommendation</div>
                    <div>{finding.recommendation}</div>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Priority Recommendations */}
      {recommendations.length > 0 && (
        <div className="cr-recs-section">
          <div className="cr-recs-title">Priority Recommendations</div>
          <ol className="cr-recs-list">
            {recommendations.map((rec, i) => (
              <li key={i}>{rec}</li>
            ))}
          </ol>
        </div>
      )}

      {/* Download section */}
      <div className="cr-download-section">
        <div className="cr-download-title">Download Report</div>
        <div className="cr-download-btns">
          <button
            className="cr-dl-btn cr-dl-btn--word"
            onClick={handleWord}
            disabled={!!downloading}
            title="Download as Word document (.docx)"
          >
            <span className="cr-dl-icon">&#128196;</span>
            {downloading === 'word' ? 'Generating…' : 'Download Word'}
          </button>
          <button
            className="cr-dl-btn cr-dl-btn--pdf"
            onClick={handlePDF}
            disabled={!!downloading}
            title="Download as PDF (.pdf)"
          >
            <span className="cr-dl-icon">&#128196;</span>
            {downloading === 'pdf' ? 'Generating…' : 'Download PDF'}
          </button>
          <button
            className="cr-dl-btn cr-dl-btn--excel"
            onClick={handleExcel}
            disabled={!!downloading}
            title="Download as Excel workbook (.xlsx)"
          >
            <span className="cr-dl-icon">&#128202;</span>
            {downloading === 'excel' ? 'Generating…' : 'Download Excel'}
          </button>
        </div>
        <div className="cr-download-hint">
          Word &amp; PDF include all findings with citations and recommendations.
          Excel includes a Summary sheet, All Findings sheet, and Test Scripts sheet.
        </div>
      </div>
    </div>
  );
}

export default ComplianceResults;
