import React from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

const STATS = [
  { value: '90%', label: 'Time Reduction\n10–15 hours → 1 hour' },
  { value: '4',   label: 'Regulations Covered\nFDA · EU · ALCOA+ · GAMP5' },
  { value: '3',   label: 'Test Types Generated\nIQ · OQ · UAT' },
];

const STEPS = [
  {
    num: 1,
    title: 'Set Validator Profile',
    desc: 'Select your target markets and GAMP5 system category. The AI automatically determines which regulations apply.',
  },
  {
    num: 2,
    title: 'Upload URS Document',
    desc: 'Upload your User Requirements Specification. The AI reviews it against all applicable regulations and identifies compliance gaps.',
  },
  {
    num: 3,
    title: 'Get Results',
    desc: 'Compliance gaps with regulatory citations and IQ, OQ, UAT test scripts are generated instantly — ready for review and approval.',
  },
];

function Dashboard() {
  return (
    <div className="dash">
      {/* Hero */}
      <section className="dash-hero">
        <h1>AI-Powered CSV Validation Assistant</h1>
        <p>Reduce validation effort by 90% using IBM watsonx AI</p>
      </section>

      {/* Stats */}
      <section className="dash-stats">
        {STATS.map((s) => (
          <div key={s.value} className="stat-card">
            <div className="stat-value">{s.value}</div>
            {s.label.split('\n').map((line, i) => (
              <div key={i} className="stat-label">{line}</div>
            ))}
          </div>
        ))}
      </section>

      {/* How it works */}
      <section className="dash-steps-wrap">
        <div className="dash-steps">
          <div className="dash-steps-title">How It Works</div>
          <div className="dash-steps-sub">Three steps from URS document to validated test scripts</div>
          <div className="dash-step-grid">
            {STEPS.map((s) => (
              <div key={s.num} className="step-card">
                <div className="step-num">{s.num}</div>
                <div className="step-title">{s.title}</div>
                <div className="step-desc">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="dash-cta">
        <div className="dash-cta-title">Ready to begin your validation?</div>
        <Link to="/validate" className="dash-start-btn">
          Start New Validation
        </Link>
      </section>
    </div>
  );
}

export default Dashboard;
