'use client';

import React, { useState } from 'react';
import { Icon } from './Icons';

export function EmailUsForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Editorial & Project Updates');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="ab-card-panel">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#16a34a', fontWeight: 700, marginBottom: 10 }}>
          <Icon name="check" />
          Message sent
        </div>
        <h2 style={{ fontSize: '1.2rem', marginBottom: 8 }}>Thank you, {name}</h2>
        <p style={{ color: 'var(--muted)', lineHeight: 1.6, marginBottom: 16 }}>
          Your message regarding <strong>{topic}</strong> has been logged for our team. We typically respond within 1–2 business days at <strong>{email}</strong>.
        </p>
        <button
          type="button"
          className="ab-btn-secondary"
          onClick={() => {
            setName('');
            setEmail('');
            setMessage('');
            setSubmitted(false);
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="ab-card-panel ab-form-grid" onSubmit={handleSubmit}>
      <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 4 }}>
        Send us a message
      </h2>
      <div className="ab-field">
        <label htmlFor="contact-name">Your Name</label>
        <input
          id="contact-name"
          type="text"
          required
          placeholder="e.g. Priya Sharma"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="ab-field">
        <label htmlFor="contact-email">Email Address</label>
        <input
          id="contact-email"
          type="email"
          required
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="ab-field">
        <label htmlFor="contact-topic">Subject / Desk</label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        >
          <option value="Editorial & Project Updates">Editorial &amp; Project Updates</option>
          <option value="Company Profile & Package Correction">Company Profile &amp; Package Correction</option>
          <option value="CRCA Awards Inquiry">CRCA Awards Inquiry</option>
          <option value="Review Moderation & Grievances">Review Moderation &amp; Grievances</option>
          <option value="Partnerships & Press">Partnerships &amp; Press</option>
        </select>
      </div>

      <div className="ab-field">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          rows={5}
          required
          placeholder="Share project details, company updates, or questions..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <button type="submit" className="ab-btn-primary" style={{ width: 'fit-content' }}>
        <Icon name="mail" />
        Send Email
      </button>
    </form>
  );
}

