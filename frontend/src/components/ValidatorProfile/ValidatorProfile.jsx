import React, { useState } from 'react';
import './ValidatorProfile.css';

const MARKETS = [
  { value: 'US', label: 'USA / FDA' },
  { value: 'EU', label: 'European Union / EMA' },
  { value: 'UK', label: 'United Kingdom / MHRA' },
  { value: 'JP', label: 'Japan / PMDA' },
  { value: 'CA', label: 'Canada / Health Canada' },
  { value: 'AU', label: 'Australia / TGA' },
  { value: 'IN', label: 'India / CDSCO' },
  { value: 'OTHER', label: 'Other' },
];

const PRODUCT_TYPES = [
  { value: 'PHARMACEUTICAL', label: 'Pharmaceutical Drug' },
  { value: 'BIOLOGIC', label: 'Biologic / Biosimilar' },
  { value: 'DEVICE', label: 'Medical Device' },
  { value: 'API', label: 'API / Active Ingredient' },
  { value: 'CLINICAL', label: 'Clinical Trial Material' },
];

const GAMP_CATEGORIES = [
  { value: '1', label: 'Category 1 — Infrastructure Software' },
  { value: '3', label: 'Category 3 — Configured Software' },
  { value: '4', label: 'Category 4 — Configured + Custom Code' },
  { value: '5', label: 'Category 5 — Custom Software' },
];

function getApplicableRegulations(markets) {
  const regs = new Set(['ALCOA+', 'GAMP5']);
  if (markets.includes('US')) regs.add('FDA 21 CFR Part 11');
  if (markets.includes('EU')) regs.add('EU Annex 11');
  if (markets.includes('UK')) regs.add('EU Annex 11');
  if (markets.includes('JP')) regs.add('PMDA ER/ES');
  if (markets.includes('CA')) regs.add('Health Canada Annex 11');
  return Array.from(regs);
}

/**
 * ValidatorProfile — step 1 of the validation workflow.
 * Collects company context and confirms applicable regulations.
 *
 * @param {function} onConfirm - Called with the profile object when confirmed.
 */
function ValidatorProfile({ onConfirm }) {
  const [companyName, setCompanyName] = useState('');
  const [companyLocation, setCompanyLocation] = useState('');
  const [manufacturingSite, setManufacturingSite] = useState('');
  const [markets, setMarkets] = useState([]);
  const [productType, setProductType] = useState('');
  const [gamp5, setGamp5] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const regulations = getApplicableRegulations(markets);

  const toggleMarket = (val) =>
    setMarkets((prev) =>
      prev.includes(val) ? prev.filter((m) => m !== val) : [...prev, val]
    );

  const isValid =
    companyName.trim() &&
    companyLocation.trim() &&
    markets.length > 0 &&
    productType &&
    gamp5;

  const handleConfirm = () => {
    if (!isValid) return;
    const profile = {
      company_name: companyName.trim(),
      company_location: companyLocation.trim(),
      manufacturing_site: manufacturingSite.trim(),
      target_markets: markets,
      product_type: productType,
      gamp5_category: gamp5,
      applicable_regulations: regulations,
    };
    setConfirmed(true);
    onConfirm(profile);
  };

  return (
    <div className="vp-card">
      <h2>Validator Profile</h2>
      <p className="vp-subtitle">
        Define your validation context so the AI applies the correct regulatory framework.
      </p>

      {/* Company Information */}
      <div className="vp-section">
        <div className="vp-section-title">Company Information</div>
        <div className="vp-row">
          <div className="vp-field">
            <label htmlFor="co-name">Company Name *</label>
            <input
              id="co-name"
              type="text"
              value={companyName}
              onChange={(e) => { setCompanyName(e.target.value); setConfirmed(false); }}
              placeholder="e.g. Pharma Corp Inc."
            />
          </div>
          <div className="vp-field">
            <label htmlFor="co-loc">Company Location *</label>
            <input
              id="co-loc"
              type="text"
              value={companyLocation}
              onChange={(e) => { setCompanyLocation(e.target.value); setConfirmed(false); }}
              placeholder="e.g. New Jersey, USA"
            />
          </div>
        </div>
        <div className="vp-row" style={{ marginTop: 12 }}>
          <div className="vp-field">
            <label htmlFor="mfg-site">Manufacturing Site</label>
            <input
              id="mfg-site"
              type="text"
              value={manufacturingSite}
              onChange={(e) => { setManufacturingSite(e.target.value); setConfirmed(false); }}
              placeholder="e.g. Site A — New Jersey"
            />
          </div>
        </div>
      </div>

      {/* Target Markets */}
      <div className="vp-section">
        <div className="vp-section-title">Target Markets *</div>
        <p className="vp-regs-label">Select all markets where the drug product is sold</p>
        <div className="vp-markets">
          {MARKETS.map((m) => (
            <label key={m.value} className="vp-check">
              <input
                type="checkbox"
                checked={markets.includes(m.value)}
                onChange={() => { toggleMarket(m.value); setConfirmed(false); }}
              />
              {m.label}
            </label>
          ))}
        </div>
      </div>

      {/* Product Type */}
      <div className="vp-section">
        <div className="vp-section-title">Product Type *</div>
        <div className="vp-radios">
          {PRODUCT_TYPES.map((pt) => (
            <label
              key={pt.value}
              className={`vp-radio${productType === pt.value ? ' vp-radio--selected' : ''}`}
            >
              <input
                type="radio"
                name="product-type"
                value={pt.value}
                checked={productType === pt.value}
                onChange={() => { setProductType(pt.value); setConfirmed(false); }}
              />
              {pt.label}
            </label>
          ))}
        </div>
      </div>

      {/* GAMP5 Category */}
      <div className="vp-section">
        <div className="vp-section-title">GAMP5 System Category *</div>
        <div className="vp-field" style={{ maxWidth: 400 }}>
          <select
            value={gamp5}
            onChange={(e) => { setGamp5(e.target.value); setConfirmed(false); }}
          >
            <option value="">Select category…</option>
            {GAMP_CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Applicable Regulations */}
      {markets.length > 0 && (
        <div className="vp-section">
          <div className="vp-section-title">Applicable Regulations</div>
          <p className="vp-regs-label">
            Based on your profile, these regulations will be applied:
          </p>
          <div className="vp-badges">
            {regulations.map((r) => (
              <span key={r} className="vp-badge">{r}</span>
            ))}
          </div>
        </div>
      )}

      {/* Confirm */}
      {confirmed ? (
        <div className="vp-confirmed">
          <span>✔</span> Profile confirmed — regulatory framework set
        </div>
      ) : (
        <button
          className="vp-confirm-btn"
          onClick={handleConfirm}
          disabled={!isValid}
        >
          Confirm Profile
        </button>
      )}
    </div>
  );
}

export default ValidatorProfile;
