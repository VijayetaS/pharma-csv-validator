import React, { useState, useCallback } from 'react';
import ValidatorProfile from '../components/ValidatorProfile/ValidatorProfile';
import DocumentUpload from '../components/DocumentUpload/DocumentUpload';
import ChatInterface from '../components/ChatInterface/ChatInterface';
import ComplianceResults from '../components/ComplianceResults/ComplianceResults';
import TestScriptViewer from '../components/TestScriptViewer/TestScriptViewer';
import { validateURS, generateTestScripts, uploadDocument } from '../api/validationApi';
import './ValidationPage.css';

/**
 * ValidationPage — orchestrates the full CSV validation workflow.
 * Manages shared state across all four workflow components.
 */
function ValidationPage() {
  const [profile, setProfile] = useState(null);
  const [profileConfirmed, setProfileConfirmed] = useState(false);
  const [ursFile, setUrsFile] = useState(null);
  const [ursText, setUrsText] = useState('');
  const [sopFiles, setSopFiles] = useState([]);
  const [isValidating, setIsValidating] = useState(false);
  const [findings, setFindings] = useState([]);
  const [appliedRegulations, setAppliedRegulations] = useState([]);
  const [scriptsByType, setScriptsByType] = useState({ IQ: [], OQ: [], UAT: [] });
  const [scriptLoading, setScriptLoading] = useState({ IQ: false, OQ: false, UAT: false });

  const handleProfileConfirm = useCallback((p) => {
    setProfile(p);
    setProfileConfirmed(true);
    setAppliedRegulations(p.applicable_regulations || []);
  }, []);

  const handleUrsFileChange = useCallback((file) => {
    setUrsFile(file);
    // Read the file text for the AI workflow
    const reader = new FileReader();
    reader.onload = (e) => setUrsText(e.target.result || '');
    reader.readAsText(file);
  }, []);

  const handleBeginValidation = useCallback(async () => {
    if (!profile || !ursText) return;
    setIsValidating(true);

    // Upload any SOP files to the company knowledge base layer
    for (const sopFile of sopFiles) {
      try { await uploadDocument(sopFile); } catch { /* non-blocking */ }
    }

    try {
      const result = await validateURS(
        {
          company_name: profile.company_name,
          company_location: profile.company_location,
          manufacturing_site: profile.manufacturing_site,
          target_markets: profile.target_markets,
          product_type: profile.product_type,
          gamp5_category: profile.gamp5_category,
        },
        ursText
      );
      // Parse findings from the result text (AI returns structured text)
      const parsed = parseFindings(result.result || result);
      setFindings(parsed);
    } catch (err) {
      console.error('Validation failed:', err);
    } finally {
      setIsValidating(false);
    }
  }, [profile, ursText, sopFiles]);

  const handleChatMessage = useCallback(
    async (message) => {
      const result = await validateURS(
        profile || { company_name: '', company_location: '', target_markets: [], product_type: 'PHARMACEUTICAL', gamp5_category: '3' },
        `USER QUESTION: ${message}\n\nURS CONTEXT:\n${ursText}`
      );
      return result.result || 'Analysis complete.';
    },
    [profile, ursText]
  );

  const handleGenerateScripts = useCallback(
    async (scriptType) => {
      setScriptLoading((prev) => ({ ...prev, [scriptType]: true }));
      try {
        const result = await generateTestScripts(
          ursText || 'General pharmaceutical document control system URS',
          scriptType,
          profile?.gamp5_category || '3'
        );
        // Wrap raw text as a single script card if not structured
        const scripts = Array.isArray(result.scripts)
          ? result.scripts
          : [{ id: `${scriptType}-001`, title: `${scriptType} Test Script`, objective: result.result || '', steps: [], type: scriptType }];
        setScriptsByType((prev) => ({ ...prev, [scriptType]: scripts }));
      } catch (err) {
        console.error('Script generation failed:', err);
      } finally {
        setScriptLoading((prev) => ({ ...prev, [scriptType]: false }));
      }
    },
    [ursText, profile]
  );

  return (
    <div className="vpage">
      <div>
        <div className="vpage-title">CSV Validation Workflow</div>
        <div className="vpage-subtitle">
          Complete each step in sequence — profile → upload → analysis → results
        </div>
      </div>

      {/* Step 1 — Validator Profile */}
      <ValidatorProfile onConfirm={handleProfileConfirm} />

      {/* Step 2 — Document Upload */}
      <DocumentUpload
        profileConfirmed={profileConfirmed}
        ursFile={ursFile}
        sopFiles={sopFiles}
        onUrsFileChange={handleUrsFileChange}
        onSopFilesChange={setSopFiles}
        onBeginValidation={handleBeginValidation}
        isLoading={isValidating}
      />

      {/* Step 3 — Chat Interface */}
      <ChatInterface
        onSendMessage={handleChatMessage}
        disabled={!profileConfirmed}
      />

      {/* Step 4a — Compliance Results */}
      <ComplianceResults
        findings={findings}
        regulations={appliedRegulations}
      />

      {/* Step 4b — Test Script Viewer */}
      <TestScriptViewer
        scriptsByType={scriptsByType}
        onGenerate={handleGenerateScripts}
        loading={scriptLoading}
        gamp5Category={profile?.gamp5_category}
      />
    </div>
  );
}

/**
 * Minimal parser: converts raw AI text into finding objects.
 * If the AI returns proper JSON, use that; otherwise create a
 * single "review" finding so the UI always has something to display.
 */
function parseFindings(raw) {
  if (!raw) return [];
  // Try JSON array first
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
    if (Array.isArray(parsed.findings)) return parsed.findings;
  } catch { /* not JSON */ }

  // Fallback: wrap the entire response as one finding for display
  return [
    {
      severity: 'Major',
      title: 'URS Compliance Review Complete',
      description: typeof raw === 'string' ? raw : JSON.stringify(raw),
      citation: 'See full analysis above',
      recommendation: 'Review the full analysis text and extract individual findings.',
    },
  ];
}

export default ValidationPage;
