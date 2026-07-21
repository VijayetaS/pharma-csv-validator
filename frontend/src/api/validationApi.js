import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 60000,
});

/**
 * Review a URS document for compliance gaps.
 * @param {Object} validatorProfile - The confirmed validator profile object.
 * @param {string} ursText - Raw text of the URS document.
 * @returns {Promise<Object>} Compliance findings from the AI agent.
 */
export async function validateURS(validatorProfile, ursText) {
  const response = await api.post('/api/validate', {
    validator_profile: validatorProfile,
    urs_text: ursText,
  });
  return response.data;
}

/**
 * Generate IQ, OQ, or UAT test scripts from URS requirements.
 * @param {string} requirements - URS requirements text.
 * @param {string} scriptType - One of "IQ", "OQ", or "UAT".
 * @param {string} gamp5Category - GAMP5 category "1"–"5".
 * @returns {Promise<Object>} Generated test scripts from the AI agent.
 */
export async function generateTestScripts(requirements, scriptType, gamp5Category) {
  const response = await api.post('/api/generate-test-scripts', {
    urs_requirements: requirements,
    script_type: scriptType,
    gamp5_category: gamp5Category,
  });
  return response.data;
}

/**
 * Upload a company SOP or work instruction to the knowledge base.
 * @param {File} file - The file object from the file input / dropzone.
 * @returns {Promise<Object>} Upload confirmation from the API.
 */
export async function uploadDocument(file) {
  const formData = new FormData();
  formData.append('file', file);
  const response = await api.post('/api/upload-document', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
}

/**
 * Check the health / readiness of the backend API.
 * @returns {Promise<Object>} Service status object.
 */
export async function checkHealth() {
  const response = await api.get('/api/health');
  return response.data;
}
