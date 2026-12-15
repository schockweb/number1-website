"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { work } from '@/data/work';

const EMAIL = 'schockweb@gmail.com';
const ACCENT = '#EA580C';

const services = [
  {
    title: 'Systems for companies with legacy systems',
    body: 'I design and develop systems for companies running on older software. That can mean replacing an ageing system step by step, connecting it to new tools, or building what sits around it, without stopping the business while it happens.',
    points: ['System design and planning', 'Modernisation and migration', 'Integrations and internal tools'],
  },
  {
    title: 'Custom websites',
    body: 'I build websites made for the business that owns them: designed and coded from scratch, fast, and easy to keep up to date.',
    points: ['Design and development', 'Content and structure', 'Hosting and launch'],
  },
];

const section: React.CSSProperties = { maxWidth: 1100, margin: '0 auto', padding: 'clamp(3.5rem, 8vw, 6rem) 1.5rem' };
const eyebrow: React.CSSProperties = { fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: ACCENT, marginBottom: '0.75rem' };
const h2: React.CSSProperties = { fontSize: 'clamp(1.8rem, 4.5vw, 2.8rem)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: '2.5rem' };

export default function LandingPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#FFFFFF', color: '#000000', fontFamily: 'var(--font-syne, sans-serif)', overflowX: 'hidden', paddingBottom: '6rem' }}>

      {/* ── HERO ── */}
      <section style={{
        minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '5rem 1.5rem', textAlign: 'center',
        background: 'radial-gradient(circle at 50% 25%, rgba(249, 115, 22, 0.05) 0%, rgba(255, 255, 255, 1) 65%)',
      }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} style={{ maxWidth: 1000, width: '100%' }}>
          <h1 style={{ fontSize: 'clamp(2.25rem, 10vw, 5.8rem)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.02, marginBottom: '1.5rem' }}>
            Number<span style={{ opacity: 0.35 }}>1</span>.Studios
          </h1>
          <p style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.6rem)', fontWeight: 700, maxWidth: 820, margin: '0 auto 2.5rem', lineHeight: 1.4 }}>
            I design and develop systems for companies with legacy systems, and build custom websites.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#work" style={{ padding: '0.9rem 1.6rem', background: '#000', color: '#fff', fontWeight: 700, borderRadius: 999, textDecoration: 'none' }}>See my work</a>
            <a href={`mailto:${EMAIL}`} style={{ padding: '0.9rem 1.6rem', border: '2px solid #000', color: '#000', fontWeight: 700, borderRadius: 999, textDecoration: 'none' }}>Email me</a>
          </div>
        </motion.div>
      </section>

      {/* ── WHAT I DO ── */}
      <section id="services" style={section}>
        <div style={eyebrow}>What I do</div>
        <h2 style={h2}>Two kinds of work</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))', gap: '1.5rem' }}>
          {services.map((s) => (
            <div key={s.title} style={{ border: '1px solid #E5E5E5', borderRadius: 20, padding: '2rem' }}>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '1rem' }}>{s.title}</h3>
              <p style={{ fontFamily: 'Inter, sans-serif', lineHeight: 1.6, color: '#333', marginBottom: '1.25rem' }}>{s.body}</p>
              <ul style={{ fontFamily: 'Inter, sans-serif', listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.5rem' }}>
                {s.points.map((p) => (
                  <li key={p} style={{ fontWeight: 600 }}><span style={{ color: ACCENT, marginRight: 8 }}>→</span>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── PREVIOUS WORK ── */}
      <section id="work" style={{ ...section, paddingTop: 0 }}>
        <div style={eyebrow}>Previous work</div>
        <h2 style={h2}>Selected projects</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))', gap: '1.5rem' }}>
          {work.map((w, i) => {
            const card = (
              <div style={{ height: '100%', background: '#F7F7F7', borderRadius: 20, padding: '1.75rem', border: w.placeholder ? '2px dashed #D4D4D4' : '1px solid #EEE' }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: ACCENT, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>{w.category}</div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.25rem' }}>{w.title}</h3>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', color: '#666', marginBottom: '1rem' }}>{w.client}</div>
                <p style={{ fontFamily: 'Inter, sans-serif', lineHeight: 1.55, color: '#333', marginBottom: '1.25rem' }}>{w.summary}</p>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {w.tags.map((t) => (
                    <span key={t} style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.8rem', fontWeight: 600, padding: '0.3rem 0.7rem', background: '#fff', borderRadius: 999, border: '1px solid #E5E5E5' }}>{t}</span>
                  ))}
                </div>
              </div>
            );
            return w.link
              ? <a key={i} href={w.link} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>{card}</a>
              : <div key={i}>{card}</div>;
          })}
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ ...section, paddingTop: 0, textAlign: 'center' }}>
        <div style={{ background: '#000', color: '#fff', borderRadius: 28, padding: 'clamp(2.5rem, 6vw, 4rem) 1.5rem' }}>
          <h2 style={{ ...h2, marginBottom: '1rem' }}>Have a system or website in mind?</h2>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.1rem', opacity: 0.8, marginBottom: '1.75rem' }}>Send me an email and tell me about it.</p>
          <a href={`mailto:${EMAIL}`} style={{ fontSize: 'clamp(1.2rem, 3vw, 1.75rem)', fontWeight: 800, color: ACCENT }}>{EMAIL}</a>
        </div>
      </section>

    </div>
  );
}
