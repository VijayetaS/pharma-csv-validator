import React, { useState } from 'react';
import LoadingSpinner from '../common/LoadingSpinner';
import './TestScriptViewer.css';
import {
  downloadTestScriptsWord,
  downloadTestScriptsPDF,
  downloadTestScriptsExcel,
} from '../../api/downloadUtils';

const TABS = ['IQ', 'OQ', 'UAT'];

function riskClass(level) {
  if (!level) return '';
  return `tsv-badge tsv-badge--${level.toLowerCase()}`;
}

function exportScript(script) {
  const lines = [
    `Test Script: ${script.id} — ${script.title}`,
    `Type: ${script.type} | Risk Level: ${script.riskLevel}`,
    `Regulatory Basis: ${script.regulatoryBasis}`,
    '',
    `Objective: ${script.objective}`,
    '',
    'Test Procedure:',
    ...(script.steps || []).map(
      (s, i) => `  Step ${i + 1}: ${s.action}\n  Expected: ${s.expected}`
    ),
    '',
    `Evidence to Capture: ${script.evidence || 'N/A'}`,
  ];
  const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${script.id}-test-script.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

/**
 * TestScriptViewer — tabbed viewer for IQ, OQ, and UAT test scripts.
 *
 * @param {Object}   scriptsByType - { IQ: [...], OQ: [...], UAT: [...] }
 * @param {function} onGenerate    - Called with scriptType ("IQ"|"OQ"|"UAT").
 * @param {Object}   loading       - { IQ: bool, OQ: bool, UAT: bool }
 * @param {string}   gamp5Category - GAMP5 category string.
 */
function TestScriptViewer({ scriptsByType = {}, onGenerate, loading = {}, gamp5Category }) {
  const [activeTab, setActiveTab]     = useState('IQ');
  const [downloading, setDownloading] = useState('');

  const scripts  = scriptsByType[activeTab] || [];
  const isLoading = loading[activeTab];

  const hasScripts = TABS.some((t) => (scriptsByType[t] || []).length > 0);

  const handleWord = async () => {
    setDownloading('word');
    try { await downloadTestScriptsWord(scriptsByType, activeTab); }
    finally { setDownloading(''); }
  };

  const handlePDF = () => {
    setDownloading('pdf');
    try { downloadTestScriptsPDF(scriptsByType, activeTab); }
    finally { setDownloading(''); }
  };

  const handleExcel = () => {
    setDownloading('excel');
    try { downloadTestScriptsExcel(scriptsByType, activeTab); }
    finally { setDownloading(''); }
  };

  return (
    <div className="tsv-card">
      <h2>Test Scripts</h2>

      {/* Tabs */}
      <div className="tsv-tabs">
        {TABS.map((t) => (
          <button
            key={t}
            className={`tsv-tab${activeTab === t ? ' tsv-tab--active' : ''}`}
            onClick={() => setActiveTab(t)}
          >
            {t} Scripts {scriptsByType[t]?.length ? `(${scriptsByType[t].length})` : ''}
          </button>
        ))}
      </div>

      {/* Generate button */}
      <div className="tsv-gen-row">
        <button
          className="tsv-gen-btn"
          onClick={() => onGenerate(activeTab)}
          disabled={isLoading}
        >
          {isLoading ? `Generating ${activeTab} Scripts…` : `Generate ${activeTab} Scripts`}
        </button>
      </div>

      {/* Loading */}
      {isLoading && (
        <LoadingSpinner message={`Generating ${activeTab} test scripts using IBM watsonx…`} />
      )}

      {/* Scripts */}
      {!isLoading && scripts.length === 0 && (
        <div className="tsv-empty">
          No {activeTab} scripts yet. Click &quot;Generate {activeTab} Scripts&quot; above.
        </div>
      )}

      {!isLoading && scripts.length > 0 && (
        <div className="tsv-scripts">
          {scripts.map((script, i) => (
            <div key={i} className="tsv-script">
              <div className="tsv-script-header">
                <span className="tsv-script-id">{script.id || `${activeTab}-${String(i + 1).padStart(3, '0')}`}</span>
                <span className="tsv-script-title">{script.title}</span>
                {script.regulatoryBasis && (
                  <span className="tsv-badge tsv-badge--reg">{script.regulatoryBasis}</span>
                )}
                {script.riskLevel && (
                  <span className={riskClass(script.riskLevel)}>{script.riskLevel}</span>
                )}
              </div>
              <div className="tsv-script-body">
                {script.objective && (
                  <div className="tsv-objective">{script.objective}</div>
                )}

                {/* Procedure table */}
                {script.steps && script.steps.length > 0 && (
                  <>
                    <div className="tsv-detail-label">Test Procedure</div>
                    <table className="tsv-proc-table">
                      <thead>
                        <tr>
                          <th style={{ width: 50 }}>Step</th>
                          <th>Action</th>
                          <th>Expected Result</th>
                        </tr>
                      </thead>
                      <tbody>
                        {script.steps.map((step, si) => (
                          <tr key={si}>
                            <td>{si + 1}</td>
                            <td>{step.action}</td>
                            <td>{step.expected}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </>
                )}

                {script.evidence && (
                  <div className="tsv-evidence">
                    <div className="tsv-detail-label">Evidence to Capture</div>
                    {script.evidence}
                  </div>
                )}

                <div className="tsv-action-row">
                  <button
                    className="tsv-action-btn tsv-copy-btn"
                    onClick={() => navigator.clipboard.writeText(JSON.stringify(script, null, 2))}
                  >
                    Copy Script
                  </button>
                  <button
                    className="tsv-action-btn tsv-export-btn"
                    onClick={() => exportScript(script)}
                  >
                    Export Script
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Download section — shown once any tab has scripts */}
      {hasScripts && (
        <div className="tsv-download-section">
          <div className="tsv-download-title">
            Download {activeTab} Scripts
          </div>
          <div className="tsv-download-btns">
            <button
              className="tsv-dl-btn tsv-dl-btn--word"
              onClick={handleWord}
              disabled={!!downloading || scripts.length === 0}
              title="Download as Word document (.docx)"
            >
              <span className="tsv-dl-icon">&#128196;</span>
              {downloading === 'word' ? 'Generating…' : 'Download Word'}
            </button>
            <button
              className="tsv-dl-btn tsv-dl-btn--pdf"
              onClick={handlePDF}
              disabled={!!downloading || scripts.length === 0}
              title="Download as PDF (.pdf)"
            >
              <span className="tsv-dl-icon">&#128196;</span>
              {downloading === 'pdf' ? 'Generating…' : 'Download PDF'}
            </button>
            <button
              className="tsv-dl-btn tsv-dl-btn--excel"
              onClick={handleExcel}
              disabled={!!downloading || scripts.length === 0}
              title="Download as Excel workbook (.xlsx)"
            >
              <span className="tsv-dl-icon">&#128202;</span>
              {downloading === 'excel' ? 'Generating…' : 'Download Excel'}
            </button>
          </div>
          <div className="tsv-download-hint">
            Downloads the currently visible {activeTab} tab. Excel includes one sheet per script type.
          </div>
        </div>
      )}
    </div>
  );
}

export default TestScriptViewer;
