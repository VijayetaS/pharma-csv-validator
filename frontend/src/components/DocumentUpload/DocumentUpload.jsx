import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import LoadingSpinner from '../common/LoadingSpinner';
import './DocumentUpload.css';

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1048576).toFixed(1)} MB`;
}

/**
 * DocumentUpload — accepts URS document and optional company SOPs.
 *
 * @param {boolean}  profileConfirmed   - Whether the validator profile is confirmed.
 * @param {function} onUrsFileChange    - Called with the URS File object.
 * @param {function} onSopFilesChange   - Called with array of SOP File objects.
 * @param {function} onBeginValidation  - Called when "Begin Validation Analysis" is clicked.
 * @param {boolean}  isLoading          - Show loading state on the begin button.
 */
function DocumentUpload({
  profileConfirmed,
  onUrsFileChange,
  onSopFilesChange,
  onBeginValidation,
  isLoading,
  ursFile,
  sopFiles,
}) {
  const onDropUrs = useCallback(
    (accepted) => { if (accepted.length) onUrsFileChange(accepted[0]); },
    [onUrsFileChange]
  );

  const onDropSop = useCallback(
    (accepted) => { if (accepted.length) onSopFilesChange(accepted); },
    [onSopFilesChange]
  );

  const { getRootProps: getUrsProps, getInputProps: getUrsInput, isDragActive: ursActive } =
    useDropzone({ onDrop: onDropUrs, accept: { 'text/markdown': ['.md'], 'text/plain': ['.txt'], 'application/pdf': ['.pdf'] }, multiple: false });

  const { getRootProps: getSopProps, getInputProps: getSopInput, isDragActive: sopActive } =
    useDropzone({ onDrop: onDropSop, accept: { 'text/markdown': ['.md'], 'text/plain': ['.txt'], 'application/pdf': ['.pdf'] }, multiple: true });

  const canBegin = profileConfirmed && ursFile && !isLoading;

  return (
    <div className="du-card">
      <h2>Upload Documents</h2>
      <p className="du-subtitle">
        Upload your URS document for AI compliance review. Optionally upload company SOPs to enhance accuracy.
      </p>

      <div className="du-zones">
        {/* URS Zone */}
        <div>
          <div className="du-section-title">URS Document — Required</div>
          <div
            {...getUrsProps()}
            className={`du-zone${ursActive ? ' du-zone--active' : ''}${ursFile ? ' du-zone--ready' : ''}`}
          >
            <input {...getUrsInput()} />
            <div className="du-zone-icon">{ursFile ? '📄' : '📂'}</div>
            <div className="du-zone-label">Upload URS Document</div>
            <div className="du-zone-hint">Drag &amp; drop or click to browse</div>
            <span className="du-zone-tag">.md · .txt · .pdf</span>
            {ursFile && (
              <div className="du-file-info">
                <span className="du-check">✔</span>
                <span className="du-file-name">{ursFile.name}</span>
                <span className="du-file-size">{formatBytes(ursFile.size)}</span>
              </div>
            )}
          </div>
        </div>

        {/* SOP Zone */}
        <div>
          <div className="du-section-title">Company SOPs — Optional</div>
          <div
            {...getSopProps()}
            className={`du-zone${sopActive ? ' du-zone--active' : ''}${sopFiles && sopFiles.length ? ' du-zone--ready' : ''}`}
          >
            <input {...getSopInput()} />
            <div className="du-zone-icon">📋</div>
            <div className="du-zone-label">Upload Company SOPs</div>
            <div className="du-zone-hint">Enhances compliance checking with your standards</div>
            <span className="du-zone-tag">.md · .txt · .pdf — multiple allowed</span>
            {sopFiles && sopFiles.length > 0 && (
              <div className="du-file-list">
                {sopFiles.map((f) => (
                  <div key={f.name} className="du-file-item">
                    <span className="du-check">✔</span>
                    <span>{f.name}</span>
                    <span style={{ color: '#525252', fontSize: 11 }}>{formatBytes(f.size)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {isLoading ? (
        <LoadingSpinner message="Analysing URS document against regulatory requirements…" />
      ) : (
        <button
          className="du-begin-btn"
          onClick={onBeginValidation}
          disabled={!canBegin}
        >
          {!profileConfirmed
            ? 'Confirm validator profile first'
            : !ursFile
            ? 'Upload URS document to begin'
            : 'Begin Validation Analysis'}
        </button>
      )}
    </div>
  );
}

export default DocumentUpload;
