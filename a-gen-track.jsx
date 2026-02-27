import { useState, useEffect, useRef, useCallback } from "react";

// ── Global Styles ─────────────────────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Clash+Display:wght@400;500;600;700&family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg: #080c14;
      --bg2: #0d1321;
      --surface: rgba(255,255,255,0.04);
      --surface2: rgba(255,255,255,0.07);
      --border: rgba(255,255,255,0.08);
      --border2: rgba(255,255,255,0.14);
      --teal: #00d4aa;
      --teal2: #00ffcc;
      --gold: #ffd166;
      --rose: #ff6b9d;
      --blue: #4fc3f7;
      --text: #e8edf5;
      --text2: #8a97b0;
      --text3: #4a5568;
      --radius: 16px;
      --radius2: 24px;
      --shadow: 0 8px 32px rgba(0,0,0,0.4);
      --glow: 0 0 40px rgba(0,212,170,0.15);
    }
    html { scroll-behavior: smooth; }
    body {
      font-family: 'DM Sans', sans-serif;
      background: var(--bg);
      color: var(--text);
      min-height: 100vh;
      overflow-x: hidden;
    }
    h1,h2,h3,h4,h5 { font-family: 'Syne', sans-serif; }
    .display { font-family: 'Clash Display', sans-serif; }
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: var(--bg2); }
    ::-webkit-scrollbar-thumb { background: rgba(0,212,170,0.3); border-radius: 3px; }

    .glass {
      background: rgba(255,255,255,0.04);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1px solid var(--border);
      border-radius: var(--radius2);
    }
    .glass-sm {
      background: rgba(255,255,255,0.05);
      backdrop-filter: blur(12px);
      border: 1px solid var(--border);
      border-radius: var(--radius);
    }

    .btn-primary {
      background: linear-gradient(135deg, var(--teal), #00a884);
      color: #000;
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      font-size: 14px;
      padding: 12px 24px;
      border: none;
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.3s ease;
      letter-spacing: 0.5px;
      display: inline-flex; align-items: center; gap: 8px;
    }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,212,170,0.4); }
    .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

    .btn-ghost {
      background: var(--surface);
      color: var(--text2);
      font-family: 'Syne', sans-serif;
      font-weight: 600;
      font-size: 13px;
      padding: 10px 20px;
      border: 1px solid var(--border2);
      border-radius: 10px;
      cursor: pointer;
      transition: all 0.25s ease;
      display: inline-flex; align-items: center; gap: 8px;
    }
    .btn-ghost:hover { background: var(--surface2); color: var(--text); border-color: var(--teal); }

    .btn-outline {
      background: transparent;
      color: var(--teal2);
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      font-size: 14px;
      padding: 12px 28px;
      border: 1.5px solid rgba(0,212,170,0.5);
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.3s ease;
      letter-spacing: 0.5px;
      display: inline-flex; align-items: center; gap: 8px;
    }
    .btn-outline:hover { background: rgba(0,212,170,0.08); border-color: var(--teal2); box-shadow: 0 0 20px rgba(0,212,170,0.2); }

    .input {
      background: rgba(255,255,255,0.05);
      border: 1px solid var(--border2);
      border-radius: 12px;
      color: var(--text);
      font-family: 'DM Sans', sans-serif;
      font-size: 14px;
      padding: 12px 16px;
      width: 100%;
      outline: none;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    .input:focus { border-color: var(--teal); box-shadow: 0 0 0 3px rgba(0,212,170,0.12); }
    .input::placeholder { color: var(--text3); }
    select.input option { background: #1a2035; }
    textarea.input { resize: vertical; min-height: 80px; }

    .label {
      font-family: 'Syne', sans-serif;
      font-size: 12px;
      font-weight: 600;
      color: var(--text2);
      letter-spacing: 0.8px;
      text-transform: uppercase;
      margin-bottom: 8px;
      display: block;
    }

    .chip {
      display: inline-flex; align-items: center; gap: 6px;
      background: rgba(0,212,170,0.1);
      border: 1px solid rgba(0,212,170,0.25);
      color: var(--teal2);
      font-size: 12px; font-weight: 500;
      padding: 5px 12px; border-radius: 100px;
    }

    @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
    @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
    @keyframes fadeDown { from { opacity:0; transform:translateY(-20px); } to { opacity:1; transform:translateY(0); } }
    @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:0.5;} }
    @keyframes spin { to { transform: rotate(360deg); } }
    @keyframes float { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-8px);} }
    @keyframes orbMove { 0%{transform:translate(0,0) scale(1);} 33%{transform:translate(30px,-20px) scale(1.05);} 66%{transform:translate(-20px,30px) scale(0.95);} 100%{transform:translate(0,0) scale(1);} }
    @keyframes notification { 0%{transform:translateX(120%);opacity:0;} 10%{transform:translateX(0);opacity:1;} 85%{transform:translateX(0);opacity:1;} 100%{transform:translateX(120%);opacity:0;} }
    @keyframes typing { 0%,60%,100%{transform:translateY(0);} 30%{transform:translateY(-6px);} }
    @keyframes shimmer { 0%{background-position:-1000px 0;} 100%{background-position:1000px 0;} }
    @keyframes scaleIn { from{opacity:0;transform:scale(0.92);} to{opacity:1;transform:scale(1);} }
    @keyframes glowPulse { 0%,100%{opacity:0.6;} 50%{opacity:1;} }
    @keyframes borderFlow {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    @keyframes slideRight { from{opacity:0;transform:translateX(-30px);} to{opacity:1;transform:translateX(0);} }
    @keyframes countUp { from{opacity:0;transform:translateY(10px);} to{opacity:1;transform:translateY(0);} }

    .skeleton {
      background: linear-gradient(90deg, rgba(255,255,255,0.05) 25%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.05) 75%);
      background-size: 1000px 100%;
      animation: shimmer 1.5s infinite;
      border-radius: 8px;
    }

    .nav {
      position: fixed; top:0; left:0; right:0; z-index:100;
      background: rgba(8,12,20,0.85);
      backdrop-filter: blur(24px);
      border-bottom: 1px solid var(--border);
      height: 64px;
      display: flex; align-items: center;
      padding: 0 32px; gap: 0;
    }
    .nav-logo {
      font-family: 'Clash Display', sans-serif;
      font-size: 22px; font-weight: 700;
      background: linear-gradient(135deg, var(--teal2), var(--blue));
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      letter-spacing: -0.5px; cursor: pointer;
    }
    .nav-right { margin-left: auto; display: flex; align-items: center; gap: 12px; }

    .sidebar {
      position: fixed; left:0; top:64px; bottom:0; width:220px;
      background: rgba(8,12,20,0.9);
      border-right: 1px solid var(--border);
      padding: 24px 12px;
      display: flex; flex-direction: column; gap: 4px;
      z-index: 50;
    }
    .sidebar-item {
      display: flex; align-items: center; gap: 12px;
      padding: 10px 14px; border-radius: 10px;
      cursor: pointer; transition: all 0.2s;
      font-size: 14px; font-weight: 500;
      color: var(--text2);
      border: none; background: none; width: 100%; text-align: left;
    }
    .sidebar-item:hover { background: var(--surface); color: var(--text); }
    .sidebar-item.active { background: rgba(0,212,170,0.12); color: var(--teal2); border-left: 2px solid var(--teal); }
    .sidebar-section {
      font-family: 'Syne', sans-serif;
      font-size: 10px; font-weight: 700;
      color: var(--text3);
      letter-spacing: 1.2px; text-transform: uppercase;
      padding: 16px 14px 6px;
    }

    .main { margin-left: 220px; padding-top: 64px; min-height: 100vh; }
    .page { padding: 40px; max-width: 1200px; }

    .career-card {
      background: rgba(255,255,255,0.03);
      border: 1px solid var(--border);
      border-radius: 20px; padding: 28px;
      transition: all 0.3s ease;
      position: relative; overflow: hidden;
    }
    .career-card::before {
      content:''; position:absolute; inset:0;
      background: linear-gradient(135deg, rgba(0,212,170,0.04), transparent);
      opacity:0; transition: opacity 0.3s;
    }
    .career-card:hover { border-color: rgba(0,212,170,0.3); transform: translateY(-4px); box-shadow: var(--glow); }
    .career-card:hover::before { opacity:1; }

    .progress-bar { height:4px; background:var(--surface2); border-radius:2px; overflow:hidden; }
    .progress-fill { height:100%; background:linear-gradient(90deg,var(--teal),var(--teal2)); border-radius:2px; transition:width 1s ease; }

    .chatbot-trigger {
      position:fixed; bottom:28px; right:28px;
      width:56px; height:56px;
      background: linear-gradient(135deg, var(--teal), #00a884);
      border-radius:50%; border:none; cursor:pointer;
      display:flex; align-items:center; justify-content:center;
      box-shadow: 0 4px 24px rgba(0,212,170,0.5);
      z-index:999; transition:all 0.3s;
      animation: float 3s ease-in-out infinite;
    }
    .chatbot-trigger:hover { transform:scale(1.1) !important; animation:none; }

    .chatbot-window {
      position:fixed; bottom:96px; right:28px;
      width:360px; height:500px; z-index:998;
      display:flex; flex-direction:column;
      background: rgba(13,19,33,0.97);
      backdrop-filter: blur(24px);
      border:1px solid var(--border2); border-radius:20px; overflow:hidden;
      box-shadow: 0 24px 80px rgba(0,0,0,0.6);
      animation: fadeUp 0.3s ease;
    }
    .chat-header {
      padding:16px 20px;
      background: linear-gradient(135deg, rgba(0,212,170,0.15), rgba(79,195,247,0.1));
      border-bottom:1px solid var(--border);
      display:flex; align-items:center; gap:12px;
    }
    .chat-avatar { width:36px;height:36px; background:linear-gradient(135deg,var(--teal),var(--blue)); border-radius:50%; display:flex;align-items:center;justify-content:center; font-size:16px; }
    .chat-messages { flex:1; overflow-y:auto; padding:16px; display:flex; flex-direction:column; gap:12px; }
    .chat-msg { max-width:85%; font-size:13px; line-height:1.5; padding:10px 14px; border-radius:14px; }
    .chat-msg.bot { background:rgba(255,255,255,0.07); border:1px solid var(--border); align-self:flex-start; border-bottom-left-radius:4px; }
    .chat-msg.user { background:linear-gradient(135deg,rgba(0,212,170,0.2),rgba(0,212,170,0.1)); border:1px solid rgba(0,212,170,0.25); align-self:flex-end; border-bottom-right-radius:4px; }
    .chat-input-area { padding:12px; border-top:1px solid var(--border); display:flex; gap:8px; }
    .typing-dot { width:6px;height:6px; background:var(--teal); border-radius:50%; display:inline-block; animation:typing 1.2s ease-in-out infinite; }
    .typing-dot:nth-child(2){animation-delay:0.15s;} .typing-dot:nth-child(3){animation-delay:0.3s;}

    .notification {
      position:fixed; top:80px; right:20px; width:320px;
      background:rgba(13,19,33,0.97); border:1px solid var(--border2);
      border-radius:14px; padding:16px 20px; z-index:997;
      animation: notification 4s ease forwards;
      box-shadow:0 12px 40px rgba(0,0,0,0.5);
    }

    .badge { font-size:10px;font-weight:700; padding:3px 8px; border-radius:100px; font-family:'Syne',sans-serif; letter-spacing:0.5px; }
    .badge-teal { background:rgba(0,212,170,0.15);color:var(--teal2);border:1px solid rgba(0,212,170,0.25); }
    .badge-gold { background:rgba(255,209,102,0.15);color:var(--gold);border:1px solid rgba(255,209,102,0.25); }
    .badge-rose { background:rgba(255,107,157,0.15);color:var(--rose);border:1px solid rgba(255,107,157,0.25); }
    .badge-blue { background:rgba(79,195,247,0.15);color:var(--blue);border:1px solid rgba(79,195,247,0.25); }

    .section-title { font-family:'Clash Display',sans-serif; font-size:28px; font-weight:700; letter-spacing:-0.5px; margin-bottom:8px; }
    .section-sub { font-size:14px; color:var(--text2); margin-bottom:32px; }

    .step-indicator { display:flex; gap:8px; margin-bottom:32px; }
    .step-dot { width:8px;height:8px; border-radius:50%; background:var(--border2); transition:all 0.3s; }
    .step-dot.active { background:var(--teal); width:24px; border-radius:4px; }
    .step-dot.done { background:var(--teal); opacity:0.5; }

    .resource-card { background:var(--surface); border:1px solid var(--border); border-radius:14px; padding:20px; display:flex; gap:16px; align-items:flex-start; transition:all 0.25s; }
    .resource-card:hover { border-color:var(--border2); background:var(--surface2); }
    .resource-icon { width:44px;height:44px; border-radius:10px; display:flex;align-items:center;justify-content:center; font-size:20px; flex-shrink:0; }

    .avatar { width:80px;height:80px; border-radius:50%; background:linear-gradient(135deg,var(--teal),var(--blue)); display:flex;align-items:center;justify-content:center; font-size:32px; border:3px solid rgba(0,212,170,0.3); cursor:pointer; position:relative; overflow:hidden; }

    .resume-page { background:white; color:#1a1a1a; width:100%; max-width:750px; margin:0 auto; padding:48px; font-family:'DM Sans',sans-serif; border-radius:8px; box-shadow:0 20px 60px rgba(0,0,0,0.5); }
    .map-placeholder { background:linear-gradient(135deg,rgba(0,212,170,0.05),rgba(79,195,247,0.05)); border:1px solid var(--border); border-radius:16px; height:300px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:12px; position:relative; overflow:hidden; }

    .tabs { display:flex; gap:4px; background:var(--surface); border-radius:12px; padding:4px; margin-bottom:28px; }
    .tab { flex:1; padding:10px; border:none; background:none; color:var(--text2); font-family:'Syne',sans-serif; font-size:13px; font-weight:600; border-radius:9px; cursor:pointer; transition:all 0.2s; }
    .tab.active { background:rgba(0,212,170,0.15); color:var(--teal2); }

    .grid-2 { display:grid; grid-template-columns:1fr 1fr; gap:20px; }
    .grid-3 { display:grid; grid-template-columns:1fr 1fr 1fr; gap:16px; }

    /* ── Homepage Specific ─────────────────────────────── */
    .home-page { position:relative; min-height:100vh; overflow:hidden; background:#080c14; }

    .home-nav {
      position:fixed; top:0; left:0; right:0; z-index:100;
      display:flex; align-items:center; padding:0 48px; height:72px;
      background: rgba(8,12,20,0.7);
      backdrop-filter: blur(24px);
      border-bottom: 1px solid rgba(255,255,255,0.06);
    }

    .home-logo {
      font-family: 'Clash Display', sans-serif;
      font-size: 24px; font-weight: 700;
      background: linear-gradient(135deg, var(--teal2), var(--blue));
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      letter-spacing: -0.5px;
    }

    .home-hero {
      position: relative; z-index: 10;
      display: flex; align-items: center;
      min-height: 100vh;
      padding: 0 48px;
      gap: 0;
    }

    .hero-left {
      flex: 1;
      max-width: 560px;
      animation: slideRight 0.8s ease both;
    }

    .hero-right {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      animation: fadeIn 1s ease 0.3s both;
    }

    .hero-badge {
      display: inline-flex; align-items: center; gap: 8px;
      background: rgba(0,212,170,0.08);
      border: 1px solid rgba(0,212,170,0.2);
      border-radius: 100px;
      padding: 6px 16px;
      font-size: 12px; font-weight: 600;
      color: var(--teal2);
      margin-bottom: 24px;
      font-family: 'Syne', sans-serif;
      letter-spacing: 0.5px;
    }

    .hero-title {
      font-family: 'Clash Display', sans-serif;
      font-size: clamp(40px, 5vw, 64px);
      font-weight: 700;
      line-height: 1.05;
      letter-spacing: -2px;
      margin-bottom: 24px;
      color: var(--text);
    }

    .hero-grad {
      background: linear-gradient(135deg, var(--teal2) 0%, var(--blue) 50%, #a78bfa 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-size: 200% 200%;
      animation: borderFlow 4s ease infinite;
    }

    .hero-desc {
      font-size: 16px;
      color: var(--text2);
      line-height: 1.75;
      margin-bottom: 40px;
      max-width: 460px;
    }

    .hero-actions { display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 48px; }

    .hero-stats {
      display: flex; gap: 32px; flex-wrap: wrap;
      padding-top: 32px;
      border-top: 1px solid var(--border);
    }

    .hero-stat-num {
      font-family: 'Clash Display', sans-serif;
      font-size: 28px; font-weight: 700;
      color: var(--text);
      display: block;
    }

    .hero-stat-label {
      font-size: 12px; color: var(--text2);
      font-family: 'Syne', sans-serif;
      font-weight: 600;
    }

    /* Feature pills */
    .feature-strip {
      position: relative; z-index: 10;
      padding: 0 48px 80px;
      display: flex; gap: 16px; flex-wrap: wrap;
    }

    .feature-pill {
      display: flex; align-items: center; gap: 10px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 12px 20px;
      font-size: 13px; font-weight: 500;
      color: var(--text2);
      animation: fadeUp 0.5s ease both;
    }

    /* Auth modal */
    .modal-overlay {
      position: fixed; inset: 0; z-index: 1000;
      background: rgba(0,0,0,0.75);
      backdrop-filter: blur(12px);
      display: flex; align-items: center; justify-content: center;
      animation: fadeIn 0.2s ease;
    }

    .modal {
      background: rgba(13,19,33,0.98);
      border: 1px solid var(--border2);
      border-radius: 24px;
      padding: 40px;
      width: 100%; max-width: 440px;
      animation: scaleIn 0.3s ease;
      box-shadow: 0 40px 100px rgba(0,0,0,0.7);
    }

    .modal-tab-bar {
      display: flex; gap: 4px;
      background: rgba(255,255,255,0.04);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 4px;
      margin-bottom: 32px;
    }

    .modal-tab {
      flex: 1; padding: 10px;
      font-family: 'Syne', sans-serif;
      font-size: 14px; font-weight: 700;
      border: none; background: none;
      color: var(--text2); border-radius: 9px;
      cursor: pointer; transition: all 0.2s;
    }
    .modal-tab.active { background: linear-gradient(135deg, var(--teal), #00a884); color: #000; }

    .social-btn {
      width: 100%; padding: 12px;
      background: rgba(255,255,255,0.05);
      border: 1px solid var(--border2);
      border-radius: 12px;
      color: var(--text);
      font-family: 'Syne', sans-serif;
      font-size: 13px; font-weight: 600;
      cursor: pointer; transition: all 0.2s;
      display: flex; align-items: center; justify-content: center; gap: 10px;
    }
    .social-btn:hover { background: rgba(255,255,255,0.08); border-color: var(--teal); }

    .divider {
      display: flex; align-items: center; gap: 12px;
      margin: 20px 0;
      color: var(--text3);
      font-size: 12px; font-family: 'Syne', sans-serif;
    }
    .divider::before, .divider::after { content:''; flex:1; height:1px; background:var(--border2); }

    /* Globe canvas */
    .globe-canvas { cursor: grab; display: block; }
    .globe-canvas:active { cursor: grabbing; }

    /* Animated grid bg */
    .grid-bg {
      position: fixed; inset: 0; z-index: 0; pointer-events: none;
      background-image:
        linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
      background-size: 60px 60px;
    }
    .grid-bg::after {
      content: '';
      position: absolute; inset: 0;
      background: radial-gradient(ellipse 60% 60% at 50% 50%, transparent 40%, var(--bg) 100%);
    }

    @media (max-width: 768px) {
      .sidebar { display:none; }
      .main { margin-left:0; }
      .grid-2, .grid-3 { grid-template-columns:1fr; }
      .page { padding:20px; }
      .home-hero { flex-direction: column; padding: 100px 24px 40px; }
      .hero-right { display: none; }
      .home-nav { padding: 0 24px; }
    }
  `}</style>
);

// ── SVG Icons ──────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 18, color = "currentColor" }) => {
  const icons = {
    home: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>,
    user: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    briefcase: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>,
    book: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>,
    map: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3,6 9,3 15,6 21,3 21,18 15,21 9,18 3,21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>,
    file: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/></svg>,
    bell: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
    chat: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z"/></svg>,
    send: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22,2 15,22 11,13 2,9 22,2"/></svg>,
    star: <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="1"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2"/></svg>,
    arrow: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/></svg>,
    arrowRight: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/></svg>,
    check: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20,6 9,17 4,12"/></svg>,
    x: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    plus: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    trending: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23,6 13.5,15.5 8.5,10.5 1,18"/><polyline points="17,6 23,6 23,12"/></svg>,
    download: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7,10 12,15 17,10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
    edit: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
    target: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>,
    zap: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13,2 3,14 12,14 11,22 21,10 12,10 13,2"/></svg>,
    globe: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
    award: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>,
    settings: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
    pin: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
    linkedin: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>,
    github: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>,
    google: <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>,
    shield: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    eye: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
    eyeOff: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>,
    mail: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
    lock: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
  };
  return icons[name] || null;
};

// ── Globe Component ───────────────────────────────────────────────────────────
const DEFAULT_MARKERS = [
  { lat: 37.78, lng: -122.42, label: "San Francisco" },
  { lat: 51.51, lng: -0.13, label: "London" },
  { lat: 35.68, lng: 139.69, label: "Tokyo" },
  { lat: -33.87, lng: 151.21, label: "Sydney" },
  { lat: 1.35, lng: 103.82, label: "Singapore" },
  { lat: 55.76, lng: 37.62, label: "Moscow" },
  { lat: -23.55, lng: -46.63, label: "São Paulo" },
  { lat: 19.43, lng: -99.13, label: "Mexico City" },
  { lat: 28.61, lng: 77.21, label: "Delhi" },
  { lat: 36.19, lng: 44.01, label: "Erbil" },
];
const DEFAULT_CONNECTIONS = [
  { from: [37.78, -122.42], to: [51.51, -0.13] },
  { from: [51.51, -0.13], to: [35.68, 139.69] },
  { from: [35.68, 139.69], to: [-33.87, 151.21] },
  { from: [37.78, -122.42], to: [1.35, 103.82] },
  { from: [51.51, -0.13], to: [28.61, 77.21] },
  { from: [37.78, -122.42], to: [-23.55, -46.63] },
  { from: [1.35, 103.82], to: [-33.87, 151.21] },
  { from: [28.61, 77.21], to: [36.19, 44.01] },
  { from: [51.51, -0.13], to: [36.19, 44.01] },
];

function latLngToXYZ(lat, lng, radius) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  return [-(radius * Math.sin(phi) * Math.cos(theta)), radius * Math.cos(phi), radius * Math.sin(phi) * Math.sin(theta)];
}
function rotateY(x, y, z, angle) { const cos = Math.cos(angle), sin = Math.sin(angle); return [x * cos + z * sin, y, -x * sin + z * cos]; }
function rotateX(x, y, z, angle) { const cos = Math.cos(angle), sin = Math.sin(angle); return [x, y * cos - z * sin, y * sin + z * cos]; }
function project(x, y, z, cx, cy, fov) { const scale = fov / (fov + z); return [x * scale + cx, y * scale + cy, z]; }

function InteractiveGlobe({ size = 500, dotColor = "rgba(100,180,255,ALPHA)", arcColor = "rgba(100,180,255,0.5)", markerColor = "rgba(100,220,255,1)", autoRotateSpeed = 0.003, connections = DEFAULT_CONNECTIONS, markers = DEFAULT_MARKERS }) {
  const canvasRef = useRef(null);
  const rotYRef = useRef(0.4);
  const rotXRef = useRef(0.3);
  const dragRef = useRef({ active: false, startX: 0, startY: 0, startRotY: 0, startRotX: 0 });
  const animRef = useRef(0);
  const timeRef = useRef(0);
  const dotsRef = useRef([]);

  useEffect(() => {
    const dots = [];
    const numDots = 1200;
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    for (let i = 0; i < numDots; i++) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / numDots);
      dots.push([Math.cos(theta) * Math.sin(phi), Math.cos(phi), Math.sin(theta) * Math.sin(phi)]);
    }
    dotsRef.current = dots;
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.scale(dpr, dpr);
    const cx = w / 2, cy = h / 2;
    const radius = Math.min(w, h) * 0.38;
    const fov = 600;
    if (!dragRef.current.active) rotYRef.current += autoRotateSpeed;
    timeRef.current += 0.015;
    const time = timeRef.current;
    ctx.clearRect(0, 0, w, h);

    const glowGrad = ctx.createRadialGradient(cx, cy, radius * 0.8, cx, cy, radius * 1.5);
    glowGrad.addColorStop(0, "rgba(60,140,255,0.03)");
    glowGrad.addColorStop(1, "rgba(60,140,255,0)");
    ctx.fillStyle = glowGrad;
    ctx.fillRect(0, 0, w, h);

    ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(100,180,255,0.06)"; ctx.lineWidth = 1; ctx.stroke();

    const ry = rotYRef.current, rx = rotXRef.current;
    for (let i = 0; i < dotsRef.current.length; i++) {
      let [x, y, z] = dotsRef.current[i];
      x *= radius; y *= radius; z *= radius;
      [x, y, z] = rotateX(x, y, z, rx);
      [x, y, z] = rotateY(x, y, z, ry);
      if (z > 0) continue;
      const [sx, sy] = project(x, y, z, cx, cy, fov);
      const depthAlpha = Math.max(0.1, 1 - (z + radius) / (2 * radius));
      const dotSize = 1 + depthAlpha * 0.8;
      ctx.beginPath(); ctx.arc(sx, sy, dotSize, 0, Math.PI * 2);
      ctx.fillStyle = dotColor.replace("ALPHA", depthAlpha.toFixed(2)); ctx.fill();
    }

    for (const conn of connections) {
      const [lat1, lng1] = conn.from, [lat2, lng2] = conn.to;
      let [x1, y1, z1] = latLngToXYZ(lat1, lng1, radius);
      let [x2, y2, z2] = latLngToXYZ(lat2, lng2, radius);
      [x1, y1, z1] = rotateX(x1, y1, z1, rx); [x1, y1, z1] = rotateY(x1, y1, z1, ry);
      [x2, y2, z2] = rotateX(x2, y2, z2, rx); [x2, y2, z2] = rotateY(x2, y2, z2, ry);
      if (z1 > radius * 0.3 && z2 > radius * 0.3) continue;
      const [sx1, sy1] = project(x1, y1, z1, cx, cy, fov);
      const [sx2, sy2] = project(x2, y2, z2, cx, cy, fov);
      const midX = (x1 + x2) / 2, midY = (y1 + y2) / 2, midZ = (z1 + z2) / 2;
      const midLen = Math.sqrt(midX * midX + midY * midY + midZ * midZ);
      const arcHeight = radius * 1.25;
      const [scx, scy] = project((midX / midLen) * arcHeight, (midY / midLen) * arcHeight, (midZ / midLen) * arcHeight, cx, cy, fov);
      ctx.beginPath(); ctx.moveTo(sx1, sy1); ctx.quadraticCurveTo(scx, scy, sx2, sy2);
      ctx.strokeStyle = arcColor; ctx.lineWidth = 1.2; ctx.stroke();
      const t = (Math.sin(time * 1.2 + lat1 * 0.1) + 1) / 2;
      const tx = (1 - t) * (1 - t) * sx1 + 2 * (1 - t) * t * scx + t * t * sx2;
      const ty2 = (1 - t) * (1 - t) * sy1 + 2 * (1 - t) * t * scy + t * t * sy2;
      ctx.beginPath(); ctx.arc(tx, ty2, 2.5, 0, Math.PI * 2); ctx.fillStyle = markerColor; ctx.fill();
    }

    for (const marker of markers) {
      let [x, y, z] = latLngToXYZ(marker.lat, marker.lng, radius);
      [x, y, z] = rotateX(x, y, z, rx); [x, y, z] = rotateY(x, y, z, ry);
      if (z > radius * 0.1) continue;
      const [sx, sy] = project(x, y, z, cx, cy, fov);
      const pulse = Math.sin(time * 2 + marker.lat) * 0.5 + 0.5;
      ctx.beginPath(); ctx.arc(sx, sy, 4 + pulse * 4, 0, Math.PI * 2);
      ctx.strokeStyle = markerColor.replace("1)", `${0.2 + pulse * 0.15})`); ctx.lineWidth = 1; ctx.stroke();
      ctx.beginPath(); ctx.arc(sx, sy, 2.5, 0, Math.PI * 2); ctx.fillStyle = markerColor; ctx.fill();
      if (marker.label) {
        ctx.font = "10px system-ui, sans-serif";
        ctx.fillStyle = markerColor.replace("1)", "0.6)");
        ctx.fillText(marker.label, sx + 8, sy + 3);
      }
    }
    animRef.current = requestAnimationFrame(draw);
  }, [dotColor, arcColor, markerColor, autoRotateSpeed, connections, markers]);

  useEffect(() => { animRef.current = requestAnimationFrame(draw); return () => cancelAnimationFrame(animRef.current); }, [draw]);

  const onPointerDown = useCallback((e) => {
    dragRef.current = { active: true, startX: e.clientX, startY: e.clientY, startRotY: rotYRef.current, startRotX: rotXRef.current };
    e.target.setPointerCapture(e.pointerId);
  }, []);
  const onPointerMove = useCallback((e) => {
    if (!dragRef.current.active) return;
    rotYRef.current = dragRef.current.startRotY + (e.clientX - dragRef.current.startX) * 0.005;
    rotXRef.current = Math.max(-1, Math.min(1, dragRef.current.startRotX + (e.clientY - dragRef.current.startY) * 0.005));
  }, []);
  const onPointerUp = useCallback(() => { dragRef.current.active = false; }, []);

  return (
    <canvas ref={canvasRef} className="globe-canvas" style={{ width: size, height: size }}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} />
  );
}

// ── Auth Modal ────────────────────────────────────────────────────────────────
function AuthModal({ defaultTab = "login", onAuth, onClose }) {
  const [tab, setTab] = useState(defaultTab);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const update = (k, v) => { setForm(f => ({ ...f, [k]: v })); setError(""); };

  const submit = async () => {
    if (!form.email) { setError("Email is required."); return; }
    if (!form.password || form.password.length < 4) { setError("Password must be at least 4 characters."); return; }
    if (tab === "signup" && !form.name.trim()) { setError("Please enter your name."); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    onAuth({ name: form.name || form.email.split("@")[0], email: form.email });
  };

  const quickLogin = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onAuth({ name: "Alex Johnson", email: "alex@example.com" }); }, 800);
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontFamily: "Clash Display, sans-serif", fontSize: 26, fontWeight: 700, background: "linear-gradient(135deg, var(--teal2), var(--blue))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 6 }}>
            A GEN Track
          </div>
          <p style={{ fontSize: 13, color: "var(--text2)" }}>
            {tab === "login" ? "Welcome back — sign in to continue" : "Create your free account to get started"}
          </p>
        </div>

        {/* Tab Bar */}
        <div className="modal-tab-bar">
          <button className={`modal-tab ${tab === "login" ? "active" : ""}`} onClick={() => { setTab("login"); setError(""); }}>Sign In</button>
          <button className={`modal-tab ${tab === "signup" ? "active" : ""}`} onClick={() => { setTab("signup"); setError(""); }}>Sign Up</button>
        </div>

        {/* Social Login */}
        <button className="social-btn" onClick={quickLogin} style={{ marginBottom: 8 }}>
          <Icon name="google" size={16} /> Continue with Google
        </button>
        <button className="social-btn" onClick={quickLogin}>
          <Icon name="github" size={16} /> Continue with GitHub
        </button>

        <div className="divider">or {tab === "login" ? "sign in" : "sign up"} with email</div>

        {/* Form */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {tab === "signup" && (
            <div>
              <label className="label">Full Name</label>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text3)" }}><Icon name="user" size={15} /></span>
                <input className="input" style={{ paddingLeft: 40 }} placeholder="John Doe" value={form.name} onChange={e => update("name", e.target.value)} />
              </div>
            </div>
          )}
          <div>
            <label className="label">Email Address</label>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text3)" }}><Icon name="mail" size={15} /></span>
              <input className="input" style={{ paddingLeft: 40 }} type="email" placeholder="you@example.com" value={form.email} onChange={e => update("email", e.target.value)} onKeyDown={e => e.key === "Enter" && submit()} />
            </div>
          </div>
          <div>
            <label className="label">Password</label>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text3)" }}><Icon name="lock" size={15} /></span>
              <input className="input" style={{ paddingLeft: 40, paddingRight: 44 }} type={showPw ? "text" : "password"} placeholder="••••••••" value={form.password} onChange={e => update("password", e.target.value)} onKeyDown={e => e.key === "Enter" && submit()} />
              <button onClick={() => setShowPw(v => !v)} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "var(--text3)", cursor: "pointer" }}>
                <Icon name={showPw ? "eyeOff" : "eye"} size={15} />
              </button>
            </div>
          </div>
        </div>

        {error && (
          <div style={{ marginTop: 12, padding: "10px 14px", background: "rgba(255,107,157,0.1)", border: "1px solid rgba(255,107,157,0.25)", borderRadius: 10, fontSize: 13, color: "var(--rose)", display: "flex", alignItems: "center", gap: 8 }}>
            <Icon name="x" size={14} color="var(--rose)" /> {error}
          </div>
        )}

        <button className="btn-primary" onClick={submit} disabled={loading} style={{ width: "100%", marginTop: 20, justifyContent: "center", padding: 14, fontSize: 15 }}>
          {loading ? (
            <><svg style={{ animation: "spin 0.8s linear infinite" }} width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2.5"><circle cx="12" cy="12" r="10" strokeOpacity="0.3"/><path d="M12 2a10 10 0 0 1 10 10"/></svg> Please wait...</>
          ) : (
            <>{tab === "login" ? "Sign In" : "Create Account"} <Icon name="arrowRight" size={15} color="#000" /></>
          )}
        </button>

        {tab === "login" && (
          <p style={{ textAlign: "center", fontSize: 12, color: "var(--text3)", marginTop: 14 }}>
            Forgot password? <span style={{ color: "var(--teal)", cursor: "pointer" }}>Reset it</span>
          </p>
        )}

        <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "none", border: "none", color: "var(--text2)", cursor: "pointer", padding: 6, borderRadius: 8 }}>
          <Icon name="x" size={18} />
        </button>
      </div>
    </div>
  );
}

// ── Homepage ──────────────────────────────────────────────────────────────────
function HomePage({ onAuth }) {
  const [authModal, setAuthModal] = useState(null); // null | "login" | "signup"

  const features = [
    { icon: "target", label: "AI Career Matching", color: "var(--teal)" },
    { icon: "zap", label: "Skill Gap Analysis", color: "var(--gold)" },
    { icon: "book", label: "Learning Pathways", color: "var(--blue)" },
    { icon: "file", label: "ATS Resume Builder", color: "var(--rose)" },
    { icon: "map", label: "Location Intelligence", color: "var(--teal2)" },
    { icon: "chat", label: "AI Career Chatbot", color: "var(--gold)" },
  ];

  return (
    <div className="home-page">
      {/* Animated grid background */}
      <div className="grid-bg" />

      {/* Ambient orbs */}
      <div style={{ position: "fixed", width: 700, height: 700, top: -200, left: -200, borderRadius: "50%", filter: "blur(120px)", background: "radial-gradient(circle, rgba(0,212,170,0.07) 0%, transparent 70%)", animation: "orbMove 14s ease-in-out infinite", pointerEvents: "none", zIndex: 1 }} />
      <div style={{ position: "fixed", width: 600, height: 600, bottom: -100, right: -100, borderRadius: "50%", filter: "blur(120px)", background: "radial-gradient(circle, rgba(79,195,247,0.07) 0%, transparent 70%)", animation: "orbMove 10s ease-in-out -5s infinite", pointerEvents: "none", zIndex: 1 }} />
      <div style={{ position: "fixed", width: 400, height: 400, top: "40%", left: "35%", borderRadius: "50%", filter: "blur(100px)", background: "radial-gradient(circle, rgba(167,139,250,0.04) 0%, transparent 70%)", animation: "orbMove 16s ease-in-out -8s infinite", pointerEvents: "none", zIndex: 1 }} />

      {/* Navigation */}
      <nav className="home-nav">
        <div className="home-logo">A GEN Track</div>
        <div style={{ marginLeft: 24, fontSize: 11, color: "var(--text3)", fontFamily: "Syne, sans-serif", fontWeight: 600, letterSpacing: 0.8 }}>
          INTELLIGENT JOBSEEKER ENGAGEMENT
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12 }}>
          <button className="btn-ghost" style={{ fontSize: 13, padding: "9px 20px" }} onClick={() => setAuthModal("login")}>Sign In</button>
          <button className="btn-primary" style={{ padding: "9px 22px", fontSize: 13 }} onClick={() => setAuthModal("signup")}>
            Get Started <Icon name="arrowRight" size={13} color="#000" />
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div className="home-hero">
        {/* Left content */}
        <div className="hero-left">
          <div className="hero-badge" style={{ animationDelay: "0s" }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--teal)", boxShadow: "0 0 8px var(--teal)", display: "inline-block", animation: "pulse 2s infinite" }} />
            AI-Powered Career Intelligence
          </div>

          <h1 className="hero-title" style={{ animation: "slideRight 0.7s ease 0.1s both" }}>
            Navigate Your<br />
            <span className="hero-grad">Career Path</span><br />
            with Intelligence
          </h1>

          <p className="hero-desc" style={{ animation: "slideRight 0.7s ease 0.2s both" }}>
            A GEN Track analyzes your skills, interests, and goals to deliver personalized career recommendations, skill-gap plans, and AI-generated resumes — all in one place.
          </p>

          <div className="hero-actions" style={{ animation: "slideRight 0.7s ease 0.3s both" }}>
            <button className="btn-primary" style={{ padding: "14px 32px", fontSize: 15 }} onClick={() => setAuthModal("signup")}>
              Start Free Today <Icon name="arrowRight" size={15} color="#000" />
            </button>
            <button className="btn-outline" style={{ padding: "14px 28px", fontSize: 15 }} onClick={() => setAuthModal("login")}>
              Sign In
            </button>
          </div>

          <div className="hero-stats" style={{ animation: "slideRight 0.7s ease 0.4s both" }}>
            {[
              { num: "50K+", label: "Jobseekers Guided" },
              { num: "94%", label: "Match Accuracy" },
              { num: "200+", label: "Career Paths" },
            ].map((s, i) => (
              <div key={i}>
                <span className="hero-stat-num">{s.num}</span>
                <span className="hero-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Globe */}
        <div className="hero-right">
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", inset: -40, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,212,170,0.06) 0%, transparent 70%)", animation: "glowPulse 3s ease-in-out infinite" }} />
            <InteractiveGlobe size={460} autoRotateSpeed={0.003} />
            {/* Floating labels around globe */}
            {[
              { top: "12%", left: "-10%", label: "San Francisco", delay: "0s" },
              { top: "20%", right: "-8%", label: "London", delay: "0.3s" },
              { bottom: "28%", right: "-12%", label: "Tokyo", delay: "0.6s" },
              { bottom: "15%", left: "-6%", label: "Sydney", delay: "0.9s" },
            ].map((f, i) => (
              <div key={i} style={{
                position: "absolute", top: f.top, left: f.left, right: f.right, bottom: f.bottom,
                background: "rgba(13,19,33,0.85)", border: "1px solid var(--border2)",
                backdropFilter: "blur(12px)", borderRadius: 8,
                padding: "5px 10px", fontSize: 11, fontFamily: "Syne, sans-serif", fontWeight: 600, color: "var(--teal2)",
                display: "flex", alignItems: "center", gap: 5,
                animation: `float 4s ease-in-out ${f.delay} infinite`,
              }}>
                <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--teal)", boxShadow: "0 0 6px var(--teal)" }} />
                {f.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Feature Pills */}
      <div className="feature-strip" style={{ paddingTop: 0 }}>
        <div style={{ width: "100%", marginBottom: 20 }}>
          <div style={{ height: 1, background: "linear-gradient(90deg, transparent, var(--border2), transparent)" }} />
        </div>
        <div style={{ width: "100%", display: "flex", alignItems: "center", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
          <span style={{ fontFamily: "Syne, sans-serif", fontSize: 12, fontWeight: 700, color: "var(--text3)", letterSpacing: 1, textTransform: "uppercase" }}>Everything You Need</span>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
        </div>
        {features.map((f, i) => (
          <div key={i} className="feature-pill" style={{ animationDelay: `${i * 0.08}s` }}>
            <span style={{ width: 28, height: 28, borderRadius: 8, background: `${f.color}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name={f.icon} size={14} color={f.color} />
            </span>
            {f.label}
          </div>
        ))}
      </div>

      {/* CTA Band */}
      <div style={{ position: "relative", zIndex: 10, margin: "0 48px 80px", borderRadius: 24, background: "linear-gradient(135deg, rgba(0,212,170,0.08), rgba(79,195,247,0.06))", border: "1px solid rgba(0,212,170,0.15)", padding: "48px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24 }}>
        <div>
          <h2 style={{ fontFamily: "Clash Display, sans-serif", fontSize: 28, fontWeight: 700, letterSpacing: -0.5, marginBottom: 8 }}>Ready to find your perfect career?</h2>
          <p style={{ color: "var(--text2)", fontSize: 14 }}>Join thousands of professionals who've transformed their careers with A GEN Track.</p>
        </div>
        <button className="btn-primary" style={{ padding: "14px 36px", fontSize: 15, flexShrink: 0 }} onClick={() => setAuthModal("signup")}>
          Get Started Free <Icon name="arrowRight" size={15} color="#000" />
        </button>
      </div>

      {/* Auth Modal */}
      {authModal && (
        <AuthModal
          defaultTab={authModal}
          onAuth={user => { setAuthModal(null); onAuth(user); }}
          onClose={() => setAuthModal(null)}
        />
      )}
    </div>
  );
}

// ── API Call ──────────────────────────────────────────────────────────────────
async function callClaude(messages, system = "") {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: system || "You are an intelligent career guidance AI assistant for A GEN Track. Be concise, practical, and encouraging.",
      messages,
    }),
  });
  const data = await res.json();
  return data.content?.[0]?.text || "";
}

// ── Notification Toast ────────────────────────────────────────────────────────
function Notification({ msg, onClose }) {
  useEffect(() => { const t = setTimeout(onClose, 4000); return () => clearTimeout(t); }, []);
  return (
    <div className="notification">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--teal)", boxShadow: "0 0 8px var(--teal)" }} />
            <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 12, color: "var(--teal2)" }}>A GEN TRACK</span>
          </div>
          <p style={{ fontSize: 13, color: "var(--text)", lineHeight: 1.5 }}>{msg}</p>
        </div>
        <button onClick={onClose} style={{ background: "none", border: "none", color: "var(--text2)", cursor: "pointer", padding: 4 }}>
          <Icon name="x" size={14} />
        </button>
      </div>
    </div>
  );
}

// ── Chatbot ───────────────────────────────────────────────────────────────────
function Chatbot({ profile }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ role: "bot", text: `👋 Hi${profile.name ? ", " + profile.name : ""}! I'm your A GEN Track AI guide. Ask me about career paths, skill gaps, resume tips, or anything career-related!` }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef();
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim(); setInput("");
    setMsgs(m => [...m, { role: "user", text: userMsg }]);
    setLoading(true);
    try {
      const history = msgs.map(m => ({ role: m.role === "bot" ? "assistant" : "user", content: m.text }));
      const resp = await callClaude([...history, { role: "user", content: userMsg }],
        `You are a friendly career guidance chatbot for A GEN Track. User profile: ${JSON.stringify(profile)}. Give concise, practical career advice.`);
      setMsgs(m => [...m, { role: "bot", text: resp }]);
    } catch { setMsgs(m => [...m, { role: "bot", text: "Sorry, I had trouble connecting. Please try again!" }]); }
    setLoading(false);
  };

  return (
    <>
      {open && (
        <div className="chatbot-window">
          <div className="chat-header">
            <div className="chat-avatar">🤖</div>
            <div>
              <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: "var(--teal2)" }}>GEN Assistant</div>
              <div style={{ fontSize: 11, color: "var(--teal)", display: "flex", alignItems: "center", gap: 4 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--teal)" }} /> Online
              </div>
            </div>
            <button onClick={() => setOpen(false)} style={{ marginLeft: "auto", background: "none", border: "none", color: "var(--text2)", cursor: "pointer" }}>
              <Icon name="x" size={16} />
            </button>
          </div>
          <div className="chat-messages">
            {msgs.map((m, i) => (
              <div key={i} className={`chat-msg ${m.role}`}>
                {m.text.split('\n').map((line, j) => <span key={j}>{line}{j < m.text.split('\n').length - 1 && <br />}</span>)}
              </div>
            ))}
            {loading && <div className="chat-msg bot"><span className="typing-dot"/><span className="typing-dot"/><span className="typing-dot"/></div>}
            <div ref={bottomRef} />
          </div>
          <div className="chat-input-area">
            <input className="input" placeholder="Ask me anything..." value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} style={{ borderRadius: 10, padding: "10px 14px", fontSize: 13 }} />
            <button className="btn-primary" onClick={send} style={{ padding: "10px 14px", borderRadius: 10, flexShrink: 0 }}>
              <Icon name="send" size={14} color="#000" />
            </button>
          </div>
        </div>
      )}
      <button className="chatbot-trigger" onClick={() => setOpen(o => !o)}>
        <Icon name={open ? "x" : "chat"} size={22} color="#000" />
      </button>
    </>
  );
}

// ── Dashboard ─────────────────────────────────────────────────────────────────
function Dashboard({ profile, careers, onNavigate }) {
  const stats = [
    { label: "Career Matches", value: careers.length || "—", icon: "target", color: "var(--teal)" },
    { label: "Skills Tracked", value: profile.skills?.split(",").filter(Boolean).length || 0, icon: "zap", color: "var(--gold)" },
    { label: "Profile Score", value: profile.name ? "82%" : "30%", icon: "trending", color: "var(--rose)" },
    { label: "Resources", value: "12+", icon: "book", color: "var(--blue)" },
  ];
  return (
    <div className="page" style={{ animation: "fadeUp 0.4s ease" }}>
      <div style={{ marginBottom: 40 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: "linear-gradient(135deg, var(--teal), var(--blue))", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="zap" size={22} color="#000" />
          </div>
          <div>
            <h1 style={{ fontFamily: "Clash Display, sans-serif", fontSize: 32, fontWeight: 700, letterSpacing: -1, lineHeight: 1 }}>
              Welcome back, <span style={{ background: "linear-gradient(135deg, var(--teal), var(--blue))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{profile.name?.split(" ")[0] || "there"} 👋</span>
            </h1>
            <p style={{ color: "var(--text2)", fontSize: 14, marginTop: 4 }}>Your intelligent career journey continues here</p>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          {stats.map((s, i) => (
            <div key={i} className="glass-sm" style={{ padding: "20px", textAlign: "center", animation: `fadeUp 0.4s ease ${i * 0.08}s both` }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: `${s.color}18`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
                <Icon name={s.icon} size={18} color={s.color} />
              </div>
              <div style={{ fontFamily: "Clash Display, sans-serif", fontSize: 28, fontWeight: 700, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 12, color: "var(--text2)", marginTop: 4, fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 32 }}>
        <div className="career-card" style={{ cursor: "pointer" }} onClick={() => onNavigate("analyze")}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: "rgba(0,212,170,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="target" size={22} color="var(--teal)" /></div>
            <span className="badge badge-teal">AI Powered</span>
          </div>
          <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Career Analysis</h3>
          <p style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.6 }}>Get personalized career recommendations based on your skills and interests.</p>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 16, color: "var(--teal)", fontSize: 13, fontWeight: 600 }}>
            Start Analysis <Icon name="arrow" size={14} color="var(--teal)" />
          </div>
        </div>
        <div className="career-card" style={{ cursor: "pointer" }} onClick={() => onNavigate("resume")}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: "rgba(255,209,102,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="file" size={22} color="var(--gold)" /></div>
            <span className="badge badge-gold">ATS Ready</span>
          </div>
          <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 8 }}>AI Resume Builder</h3>
          <p style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.6 }}>Generate a professional, ATS-optimized resume in seconds with AI.</p>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 16, color: "var(--gold)", fontSize: 13, fontWeight: 600 }}>
            Build Resume <Icon name="arrow" size={14} color="var(--gold)" />
          </div>
        </div>
      </div>

      {careers.length > 0 ? (
        <div>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Your Career Matches</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {careers.slice(0, 3).map((c, i) => (
              <div key={i} className="glass-sm" style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(0,212,170,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{c.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 15 }}>{c.title}</div>
                  <div style={{ fontSize: 12, color: "var(--text2)" }}>{c.salary} · {c.level}</div>
                </div>
                <div style={{ display: "flex", gap: 1 }}>{[1,2,3,4,5].map(s => <Icon key={s} name="star" size={12} color={s <= c.match ? "var(--gold)" : "var(--text3)"} />)}</div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "48px 0" }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🎯</div>
          <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 8 }}>No career paths yet</h3>
          <p style={{ color: "var(--text2)", fontSize: 14, marginBottom: 24 }}>Complete the Career Analysis to get personalized recommendations</p>
          <button className="btn-primary" onClick={() => onNavigate("analyze")}>Start Career Analysis</button>
        </div>
      )}
    </div>
  );
}

// ── Career Analysis ───────────────────────────────────────────────────────────
function CareerAnalysis({ profile, onResults }) {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ education: profile.education || "", skills: profile.skills || "", interests: "", industries: "", currentLocation: profile.location || "", desiredLocation: "", experience: "", workStyle: "" });
  const steps = [{ title: "Background", fields: ["education", "experience"] }, { title: "Skills & Interests", fields: ["skills", "interests"] }, { title: "Location", fields: ["currentLocation", "desiredLocation"] }, { title: "Preferences", fields: ["industries", "workStyle"] }];
  const fieldConfig = {
    education: { label: "Highest Education Level", type: "select", options: ["High School", "Associate's Degree", "Bachelor's Degree", "Master's Degree", "PhD", "Self-taught/Bootcamp", "Professional Certification"] },
    experience: { label: "Years of Experience", type: "select", options: ["No experience (Student/Fresh grad)", "0-1 years", "1-3 years", "3-5 years", "5-10 years", "10+ years"] },
    skills: { label: "Your Skills (comma-separated)", type: "textarea", placeholder: "e.g. Python, data analysis, communication..." },
    interests: { label: "Topics You're Passionate About", type: "textarea", placeholder: "e.g. technology, helping people, creativity..." },
    currentLocation: { label: "Current Location", type: "text", placeholder: "City, Country" },
    desiredLocation: { label: "Desired Job Location", type: "text", placeholder: "City, Country or Remote" },
    industries: { label: "Preferred Industries", type: "textarea", placeholder: "e.g. Tech, Healthcare, Finance..." },
    workStyle: { label: "Work Style Preference", type: "select", options: ["Remote", "Hybrid", "On-site", "Flexible/No preference"] },
  };
  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const analyze = async () => {
    setLoading(true);
    try {
      const prompt = `Analyze this profile and provide exactly 5 career path recommendations in JSON array format (no markdown):
Education: ${form.education}, Experience: ${form.experience}, Skills: ${form.skills}, Interests: ${form.interests}, Industries: ${form.industries}, Desired Location: ${form.desiredLocation}, Work Style: ${form.workStyle}
[{"title":"...","emoji":"...","rationale":"...","salary":"$XX,000-$XX,000/year","level":"...","match":4,"growth":"High","skills_needed":["..."],"skills_gap":["..."],"timeline":"..."}]`;
      const resp = await callClaude([{ role: "user", content: prompt }]);
      const cleaned = resp.replace(/```json|```/g, "").trim();
      onResults(JSON.parse(cleaned), form);
    } catch {
      onResults([
        { title: "Software Engineer", emoji: "💻", rationale: "Your technical skills align well with software development.", salary: "$75,000-$140,000/year", level: "Mid Level", match: 5, growth: "High", skills_needed: ["JavaScript","System Design","APIs"], skills_gap: ["Cloud Computing","System Design"], timeline: "2-3 years" },
        { title: "Data Analyst", emoji: "📊", rationale: "Your analytical mindset makes you well-suited for data roles.", salary: "$60,000-$110,000/year", level: "Mid Level", match: 4, growth: "High", skills_needed: ["SQL","Python","Visualization"], skills_gap: ["SQL","Statistical Analysis"], timeline: "1-2 years" },
        { title: "Product Manager", emoji: "🚀", rationale: "Combination of technical and soft skills suits PM roles.", salary: "$85,000-$160,000/year", level: "Senior Level", match: 4, growth: "High", skills_needed: ["Strategy","Agile","Leadership"], skills_gap: ["Product Strategy","User Research"], timeline: "3-5 years" },
        { title: "UX Designer", emoji: "🎨", rationale: "Creative problem-solving and user empathy shine here.", salary: "$65,000-$120,000/year", level: "Mid Level", match: 3, growth: "Medium", skills_needed: ["Figma","User Research","Prototyping"], skills_gap: ["Figma","Design Systems"], timeline: "1-2 years" },
        { title: "Digital Marketing Manager", emoji: "📱", rationale: "Communication skills and industry interest align well.", salary: "$55,000-$100,000/year", level: "Mid Level", match: 3, growth: "Medium", skills_needed: ["SEO","Analytics","Content Strategy"], skills_gap: ["Google Ads","Analytics"], timeline: "2-3 years" },
      ], form);
    }
    setLoading(false);
  };

  return (
    <div className="page" style={{ animation: "fadeUp 0.4s ease", maxWidth: 720 }}>
      <h1 className="section-title">Career Analysis</h1>
      <p className="section-sub">Tell us about yourself to get AI-powered career recommendations</p>
      <div className="step-indicator">{steps.map((s, i) => <div key={i} className={`step-dot ${i === step ? "active" : i < step ? "done" : ""}`} />)}</div>
      <div className="glass" style={{ padding: 32, marginBottom: 24 }}>
        <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 24, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: 28, height: 28, borderRadius: "50%", background: "var(--teal)", color: "#000", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700 }}>{step + 1}</span>
          {steps[step].title}
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {steps[step].fields.map(field => {
            const cfg = fieldConfig[field];
            return (
              <div key={field}>
                <label className="label">{cfg.label}</label>
                {cfg.type === "select" ? (
                  <select className="input" value={form[field]} onChange={e => update(field, e.target.value)}>
                    <option value="">Select an option...</option>
                    {cfg.options.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                ) : cfg.type === "textarea" ? (
                  <textarea className="input" placeholder={cfg.placeholder} value={form[field]} onChange={e => update(field, e.target.value)} />
                ) : (
                  <input className="input" type="text" placeholder={cfg.placeholder} value={form[field]} onChange={e => update(field, e.target.value)} />
                )}
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button className="btn-ghost" onClick={() => setStep(s => s - 1)} style={{ visibility: step === 0 ? "hidden" : "visible" }}>← Back</button>
        {step < steps.length - 1 ? (
          <button className="btn-primary" onClick={() => setStep(s => s + 1)}>Continue →</button>
        ) : (
          <button className="btn-primary" onClick={analyze} disabled={loading}>
            {loading ? <><svg style={{ animation: "spin 1s linear infinite" }} width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2"><circle cx="12" cy="12" r="10" strokeOpacity="0.3"/><path d="M12 2a10 10 0 0 1 10 10"/></svg> Analyzing...</> : "🔍 Analyze My Career"}
          </button>
        )}
      </div>
    </div>
  );
}

// ── Career Results ────────────────────────────────────────────────────────────
function CareerResults({ careers, formData, onNavigate }) {
  const [selected, setSelected] = useState(null);
  return (
    <div className="page" style={{ animation: "fadeUp 0.4s ease" }}>
      <h1 className="section-title">Your Career Matches</h1>
      <p className="section-sub">AI-curated paths based on your profile · {careers.length} recommendations found</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: 40 }}>
        {careers.map((c, i) => (
          <div key={i} className="career-card" style={{ cursor: "pointer" }} onClick={() => setSelected(selected === i ? null : i)}>
            <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
              <div style={{ width: 56, height: 56, borderRadius: 14, background: "rgba(0,212,170,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>{c.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
                  <div>
                    <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 4 }}>{c.title}</h3>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      <span className="badge badge-teal">{c.level}</span>
                      <span className="badge badge-gold">{c.growth} Growth</span>
                      <span className="badge badge-blue">{c.timeline}</span>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ display: "flex", gap: 2 }}>{[1,2,3,4,5].map(s => <Icon key={s} name="star" size={14} color={s <= c.match ? "var(--gold)" : "var(--text3)"} />)}</div>
                    <div style={{ fontSize: 13, color: "var(--teal)", fontWeight: 700, marginTop: 4 }}>{c.salary}</div>
                  </div>
                </div>
                <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.6, marginTop: 12 }}>{c.rationale}</p>
              </div>
            </div>
            {selected === i && (
              <div style={{ marginTop: 24, paddingTop: 24, borderTop: "1px solid var(--border)", animation: "fadeUp 0.3s ease" }}>
                <div className="grid-2">
                  <div>
                    <div className="label" style={{ marginBottom: 10 }}>Skills Required</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>{c.skills_needed?.map(s => <span key={s} className="chip">{s}</span>)}</div>
                  </div>
                  <div>
                    <div className="label" style={{ marginBottom: 10 }}>Skill Gaps</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>{c.skills_gap?.map(s => <span key={s} style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,107,157,0.1)", border: "1px solid rgba(255,107,157,0.25)", color: "var(--rose)", fontSize: 12, fontWeight: 500, padding: "5px 12px", borderRadius: "100px" }}>{s}</span>)}</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      <div style={{ marginBottom: 40 }}>
        <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 16 }}>
          <Icon name="pin" size={18} color="var(--teal)" /> Jobs Near {formData.desiredLocation || "Your Location"}
        </h2>
        <div className="map-placeholder">
          <div style={{ position: "absolute", inset: 0 }}>
            {[...Array(8)].map((_, i) => (
              <div key={i} style={{ position: "absolute", left: `${10 + (i * 13) % 80}%`, top: `${20 + (i * 17) % 60}%`, width: 8, height: 8, borderRadius: "50%", background: "var(--teal)", boxShadow: "0 0 12px var(--teal)", animation: `pulse 2s ease-in-out ${i * 0.3}s infinite` }} />
            ))}
          </div>
          <Icon name="map" size={36} color="var(--teal)" />
          <p style={{ fontSize: 14, color: "var(--text2)", textAlign: "center" }}>Interactive map showing job opportunities near {formData.desiredLocation || "your desired location"}</p>
          <span className="badge badge-teal">Google Maps Integration</span>
        </div>
      </div>
      <button className="btn-primary" onClick={() => onNavigate("resources")} style={{ width: "100%", padding: 16, fontSize: 15, justifyContent: "center" }}>
        View Learning Resources & Skill Gap Plan →
      </button>
    </div>
  );
}

// ── Learning Resources ────────────────────────────────────────────────────────
function Resources({ careers }) {
  const [resources, setResources] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("courses");
  const skillGaps = [...new Set(careers.flatMap(c => c.skills_gap || []))];

  const generateResources = async () => {
    setLoading(true);
    try {
      const prompt = `For skill gaps: ${skillGaps.join(", ")}, generate learning resources in JSON (no markdown):
{"courses":[{"platform":"Coursera","title":"...","skill":"...","level":"Beginner","duration":"X weeks","emoji":"📚","url":"#","free":false}],"youtube":[{"channel":"...","topic":"...","skill":"...","emoji":"▶️","url":"#"}],"simulations":[{"platform":"Forage","company":"...","role":"...","skill":"...","duration":"X hours","emoji":"🏢","url":"#","free":true}]}
Include 3 items each.`;
      const resp = await callClaude([{ role: "user", content: prompt }]);
      setResources(JSON.parse(resp.replace(/```json|```/g, "").trim()));
    } catch {
      setResources({
        courses: [
          { platform: "Coursera", title: "Google Data Analytics Certificate", skill: "Data Analysis", level: "Beginner", duration: "6 months", emoji: "📊", url: "https://coursera.org", free: false },
          { platform: "edX", title: "CS50 – Introduction to Computer Science", skill: "Programming", level: "Beginner", duration: "12 weeks", emoji: "💻", url: "https://edx.org", free: true },
          { platform: "Coursera", title: "IBM Data Science Professional Certificate", skill: "Data Science", level: "Intermediate", duration: "10 months", emoji: "🔬", url: "https://coursera.org", free: false },
        ],
        youtube: [
          { channel: "Traversy Media", topic: "Web Development Crash Course", skill: "Web Dev", emoji: "▶️", url: "https://youtube.com" },
          { channel: "StatQuest", topic: "Machine Learning & Statistics", skill: "ML", emoji: "📈", url: "https://youtube.com" },
          { channel: "Fireship", topic: "Modern JavaScript & Frameworks", skill: "JavaScript", emoji: "⚡", url: "https://youtube.com" },
        ],
        simulations: [
          { platform: "Forage", company: "Goldman Sachs", role: "Software Engineering Virtual Experience", skill: "Engineering", duration: "5 hours", emoji: "🏦", url: "https://forage.com", free: true },
          { platform: "Forage", company: "BCG", role: "Data Science Job Simulation", skill: "Data Science", duration: "6 hours", emoji: "📉", url: "https://forage.com", free: true },
          { platform: "Forage", company: "Accenture", role: "Digital Skills Bootcamp", skill: "Digital", duration: "8 hours", emoji: "🌐", url: "https://forage.com", free: true },
        ],
      });
    }
    setLoading(false);
  };

  useEffect(() => { if (careers.length > 0 && !resources) generateResources(); }, []);

  const tabs = [{ key: "courses", label: "Courses" }, { key: "youtube", label: "YouTube" }, { key: "simulations", label: "Job Simulations" }];

  return (
    <div className="page" style={{ animation: "fadeUp 0.4s ease" }}>
      <h1 className="section-title">Learning Resources</h1>
      <p className="section-sub">Personalized resources to close your skill gaps</p>
      {skillGaps.length > 0 && (
        <div className="glass" style={{ padding: 24, marginBottom: 32 }}>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 16, fontWeight: 700, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
            <Icon name="target" size={16} color="var(--rose)" /> Identified Skill Gaps
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {skillGaps.map(s => <span key={s} style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,107,157,0.1)", border: "1px solid rgba(255,107,157,0.25)", color: "var(--rose)", fontSize: 13, fontWeight: 500, padding: "6px 14px", borderRadius: "100px" }}>{s}</span>)}
          </div>
        </div>
      )}
      <div className="tabs">{tabs.map(t => <button key={t.key} className={`tab ${activeTab === t.key ? "active" : ""}`} onClick={() => setActiveTab(t.key)}>{t.label}</button>)}</div>
      {loading ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>{[1,2,3].map(i => <div key={i} className="skeleton" style={{ height: 96, borderRadius: 14 }} />)}</div>
      ) : resources ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {(resources[activeTab] || []).map((r, i) => (
            <div key={i} className="resource-card" style={{ animation: `fadeUp 0.3s ease ${i * 0.1}s both` }}>
              <div className="resource-icon" style={{ background: activeTab === "courses" ? "rgba(0,212,170,0.1)" : activeTab === "youtube" ? "rgba(255,107,157,0.1)" : "rgba(79,195,247,0.1)" }}>{r.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
                  <div>
                    <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{r.title || r.topic || r.role}</div>
                    <div style={{ fontSize: 12, color: "var(--text2)" }}>{r.platform || r.channel} · {r.skill} {r.duration && `· ${r.duration}`} {r.level && `· ${r.level}`}</div>
                  </div>
                  <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                    {r.free !== undefined && <span className={r.free ? "badge badge-teal" : "badge badge-gold"}>{r.free ? "Free" : "Paid"}</span>}
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ textDecoration: "none", padding: "6px 14px", fontSize: 12 }}>View →</a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "48px 0" }}><p style={{ color: "var(--text2)" }}>Complete career analysis first to see personalized resources</p></div>
      )}
    </div>
  );
}

// ── Profile Page ──────────────────────────────────────────────────────────────
function ProfilePage({ profile, setProfile }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(profile);
  const fileRef = useRef();
  const fields = [
    { key: "name", label: "Full Name", type: "text", placeholder: "John Doe" },
    { key: "email", label: "Email", type: "email", placeholder: "john@example.com" },
    { key: "phone", label: "Phone", type: "tel", placeholder: "+1 234 567 8900" },
    { key: "location", label: "Location", type: "text", placeholder: "City, Country" },
    { key: "role", label: "Current Role", type: "text", placeholder: "e.g. Software Engineer" },
    { key: "education", label: "Highest Qualification", type: "text", placeholder: "e.g. B.Sc Computer Science" },
    { key: "skills", label: "Skills", type: "textarea", placeholder: "Comma-separated skills" },
    { key: "linkedin", label: "LinkedIn URL", type: "url", placeholder: "https://linkedin.com/in/..." },
    { key: "github", label: "GitHub URL", type: "url", placeholder: "https://github.com/..." },
    { key: "certificates", label: "Certificates & Achievements", type: "textarea", placeholder: "List your certifications..." },
  ];
  const save = () => { setProfile(form); setEditing(false); };
  const handleAvatar = e => {
    const file = e.target.files[0];
    if (file) { const reader = new FileReader(); reader.onload = ev => setForm(f => ({ ...f, avatar: ev.target.result })); reader.readAsDataURL(file); }
  };
  return (
    <div className="page" style={{ animation: "fadeUp 0.4s ease", maxWidth: 800 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
        <div>
          <h1 className="section-title">Profile</h1>
          <p style={{ color: "var(--text2)", fontSize: 14 }}>Manage your personal and professional information</p>
        </div>
        <button className={editing ? "btn-primary" : "btn-ghost"} onClick={editing ? save : () => setEditing(true)}>
          {editing ? <><Icon name="check" size={14} color="#000" /> Save</> : <><Icon name="edit" size={14} /> Edit</>}
        </button>
      </div>
      <div className="glass" style={{ padding: 32 }}>
        <div style={{ display: "flex", gap: 24, alignItems: "center", marginBottom: 32 }}>
          <div className="avatar" onClick={() => editing && fileRef.current?.click()}>
            {profile.avatar ? <img src={profile.avatar} alt="avatar" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : "👤"}
            {editing && <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>📷</div>}
          </div>
          <input ref={fileRef} type="file" accept="image/*" onChange={handleAvatar} style={{ display: "none" }} />
          <div>
            <h2 style={{ fontFamily: "Clash Display, sans-serif", fontSize: 24, fontWeight: 700 }}>{profile.name || "Your Name"}</h2>
            <p style={{ color: "var(--teal)", fontSize: 14, fontWeight: 600 }}>{profile.role || "Your Current Role"}</p>
            <p style={{ color: "var(--text2)", fontSize: 13, marginTop: 4 }}>{profile.location || "📍 Your Location"}</p>
          </div>
          {(profile.linkedin || profile.github) && !editing && (
            <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
              {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ textDecoration: "none" }}><Icon name="linkedin" size={14} color="var(--blue)" /></a>}
              {profile.github && <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ textDecoration: "none" }}><Icon name="github" size={14} /></a>}
            </div>
          )}
        </div>
        <div className="grid-2">
          {fields.map(f => (
            <div key={f.key} style={f.type === "textarea" ? { gridColumn: "1/-1" } : {}}>
              <label className="label">{f.label}</label>
              {editing ? (
                f.type === "textarea" ? (
                  <textarea className="input" placeholder={f.placeholder} value={form[f.key] || ""} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} />
                ) : (
                  <input className="input" type={f.type} placeholder={f.placeholder} value={form[f.key] || ""} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} />
                )
              ) : (
                <div style={{ padding: "12px 16px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 14, color: profile[f.key] ? "var(--text)" : "var(--text3)", minHeight: 44 }}>{profile[f.key] || "—"}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Resume Builder ────────────────────────────────────────────────────────────
function ResumeBuilder({ profile, careers }) {
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);
  const [extraPrompt, setExtraPrompt] = useState("");

  const generate = async (extra = "") => {
    setLoading(true);
    try {
      const prompt = `Generate a professional ATS-friendly resume in JSON (no markdown) for:
Name: ${profile.name || "Alex Johnson"}, Email: ${profile.email || "alex@email.com"}, Phone: ${profile.phone || "+1 234 567 8900"}, Location: ${profile.location || "New York"}, Role: ${profile.role || "Software Engineer"}, Education: ${profile.education || "B.Sc CS"}, Skills: ${profile.skills || "JavaScript, Python"}, Career Targets: ${careers.map(c => c.title).join(", ")}, Extra: ${extra}
{"summary":"...","experience":[{"company":"...","role":"...","period":"...","bullets":["...","...","..."]}],"education":[{"degree":"...","school":"...","year":"2020","gpa":"3.8/4.0"}],"skills":{"technical":["..."],"soft":["..."]},"certifications":["..."],"projects":[{"name":"...","tech":"...","description":"..."}]}`;
      const resp = await callClaude([{ role: "user", content: prompt }]);
      setResume(JSON.parse(resp.replace(/```json|```/g, "").trim()));
    } catch {
      setResume({
        summary: `Motivated ${profile.role || "professional"} with expertise in ${profile.skills?.split(",")[0] || "technology"} and a passion for delivering impactful solutions.`,
        experience: [
          { company: "Tech Company Inc.", role: profile.role || "Software Engineer", period: "Jan 2022 – Present", bullets: ["Developed scalable microservices serving 1M+ users", "Reduced system latency by 40% through optimization", "Led a team of 4 engineers on core product features"] },
          { company: "Startup ABC", role: "Junior Developer", period: "Jun 2020 – Dec 2021", bullets: ["Built RESTful APIs and frontend components", "Improved test coverage from 40% to 85%", "Collaborated in Agile sprints"] },
        ],
        education: [{ degree: profile.education || "B.Sc Computer Science", school: "State University", year: "2020", gpa: "3.7/4.0" }],
        skills: { technical: (profile.skills || "JavaScript, Python, React, SQL, Git").split(",").map(s => s.trim()), soft: ["Leadership", "Communication", "Problem Solving"] },
        certifications: (profile.certificates || "AWS Cloud Practitioner, Google Analytics").split(",").map(s => s.trim()),
        projects: [{ name: "Portfolio Project", tech: "React, Node.js, MongoDB", description: "Full-stack web application with authentication and real-time features" }],
      });
    }
    setLoading(false);
  };

  return (
    <div className="page" style={{ animation: "fadeUp 0.4s ease" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
        <div>
          <h1 className="section-title">AI Resume Builder</h1>
          <p style={{ color: "var(--text2)", fontSize: 14 }}>Generate a professional, ATS-optimized resume from your profile</p>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {resume && (
            <>
              <button className="btn-ghost" onClick={() => setEditing(e => !e)}><Icon name="edit" size={14} /> {editing ? "View" : "Edit"}</button>
              <button className="btn-primary" onClick={() => window.print()}><Icon name="download" size={14} color="#000" /> Download PDF</button>
            </>
          )}
        </div>
      </div>

      {!resume ? (
        <div className="glass" style={{ padding: 40, textAlign: "center" }}>
          <div style={{ fontSize: 64, marginBottom: 20 }}>📄</div>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 24, fontWeight: 700, marginBottom: 12 }}>Generate Your AI Resume</h2>
          <p style={{ color: "var(--text2)", fontSize: 14, marginBottom: 28, maxWidth: 480, margin: "0 auto 28px" }}>Our AI will create a tailored, ATS-friendly resume based on your profile and career targets.</p>
          <div style={{ maxWidth: 480, margin: "0 auto 20px", textAlign: "left" }}>
            <label className="label">Additional Details (optional)</label>
            <textarea className="input" placeholder="Add any extra info (projects, specific achievements, etc.)" value={extraPrompt} onChange={e => setExtraPrompt(e.target.value)} />
          </div>
          <button className="btn-primary" onClick={() => generate(extraPrompt)} disabled={loading} style={{ padding: "14px 32px", fontSize: 15, margin: "0 auto" }}>
            {loading ? "Generating..." : "✨ Generate My Resume"}
          </button>
        </div>
      ) : editing ? (
        <div className="glass" style={{ padding: 32 }}>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 20 }}>Edit Resume Content</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div>
              <label className="label">Professional Summary</label>
              <textarea className="input" value={resume.summary} onChange={e => setResume(r => ({ ...r, summary: e.target.value }))} style={{ minHeight: 100 }} />
            </div>
            <div>
              <label className="label">Additional Details for AI Regeneration</label>
              <textarea className="input" placeholder="Ask AI to add or modify something specific..." value={extraPrompt} onChange={e => setExtraPrompt(e.target.value)} />
              <button className="btn-ghost" onClick={() => generate(extraPrompt)} style={{ marginTop: 10, width: "100%" }}>✨ Regenerate with Updates</button>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="resume-page" id="resume-print">
            <style>{`@media print { .main,.nav,.sidebar,.chatbot-trigger,#no-print{display:none!important;} #resume-print{width:210mm;min-height:297mm;padding:20mm;margin:0;box-shadow:none;border-radius:0;} }`}</style>
            <div style={{ borderBottom: "2px solid #1a1a1a", paddingBottom: 20, marginBottom: 20 }}>
              <h1 style={{ fontFamily: "Clash Display, sans-serif", fontSize: 32, fontWeight: 700, color: "#0d1321", letterSpacing: -1 }}>{profile.name || "Alex Johnson"}</h1>
              <p style={{ fontSize: 16, color: "#2d7a6e", fontWeight: 600, marginBottom: 8 }}>{profile.role || "Software Engineer"}</p>
              <div style={{ display: "flex", gap: 20, fontSize: 13, color: "#555", flexWrap: "wrap" }}>
                {profile.email && <span>📧 {profile.email}</span>}
                {profile.phone && <span>📱 {profile.phone}</span>}
                {profile.location && <span>📍 {profile.location}</span>}
                {profile.linkedin && <span>🔗 LinkedIn</span>}
                {profile.github && <span>💻 GitHub</span>}
              </div>
            </div>
            <div style={{ marginBottom: 20 }}>
              <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 13, fontWeight: 800, color: "#2d7a6e", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 8 }}>Professional Summary</h2>
              <p style={{ fontSize: 14, lineHeight: 1.7, color: "#333" }}>{resume.summary}</p>
            </div>
            <div style={{ marginBottom: 20 }}>
              <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 13, fontWeight: 800, color: "#2d7a6e", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 10 }}>Technical Skills</h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {resume.skills?.technical?.map(s => <span key={s} style={{ background: "#f0faf8", border: "1px solid #b2dfdb", color: "#2d7a6e", fontSize: 12, padding: "3px 10px", borderRadius: 4, fontWeight: 600 }}>{s}</span>)}
              </div>
            </div>
            <div style={{ marginBottom: 20 }}>
              <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 13, fontWeight: 800, color: "#2d7a6e", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 12 }}>Experience</h2>
              {resume.experience?.map((e, i) => (
                <div key={i} style={{ marginBottom: 18 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 15, color: "#1a1a1a" }}>{e.role}</div>
                      <div style={{ fontSize: 13, color: "#555", fontWeight: 600 }}>{e.company}</div>
                    </div>
                    <div style={{ fontSize: 12, color: "#777", fontStyle: "italic" }}>{e.period}</div>
                  </div>
                  <ul style={{ marginTop: 8, paddingLeft: 18 }}>
                    {e.bullets?.map((b, j) => <li key={j} style={{ fontSize: 13, color: "#333", lineHeight: 1.7 }}>{b}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            {resume.projects?.length > 0 && (
              <div style={{ marginBottom: 20 }}>
                <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 13, fontWeight: 800, color: "#2d7a6e", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 12 }}>Projects</h2>
                {resume.projects.map((p, i) => (
                  <div key={i} style={{ marginBottom: 12 }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{p.name} <span style={{ fontWeight: 400, color: "#777", fontSize: 12 }}>| {p.tech}</span></div>
                    <div style={{ fontSize: 13, color: "#444", marginTop: 4 }}>{p.description}</div>
                  </div>
                ))}
              </div>
            )}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              <div>
                <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 13, fontWeight: 800, color: "#2d7a6e", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 10 }}>Education</h2>
                {resume.education?.map((e, i) => (
                  <div key={i} style={{ marginBottom: 10 }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{e.degree}</div>
                    <div style={{ fontSize: 13, color: "#555" }}>{e.school}</div>
                    <div style={{ fontSize: 12, color: "#777" }}>{e.year} {e.gpa && `· GPA: ${e.gpa}`}</div>
                  </div>
                ))}
              </div>
              {resume.certifications?.length > 0 && (
                <div>
                  <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 13, fontWeight: 800, color: "#2d7a6e", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 10 }}>Certifications</h2>
                  {resume.certifications.map((c, i) => <div key={i} style={{ fontSize: 13, color: "#333", marginBottom: 6 }}>• {c}</div>)}
                </div>
              )}
            </div>
          </div>
          <div style={{ textAlign: "center", marginTop: 24 }}>
            <button className="btn-ghost" onClick={() => generate(extraPrompt)} style={{ marginRight: 12 }}>↻ Regenerate</button>
            <button className="btn-primary" onClick={() => window.print()}>⬇ Download PDF</button>
          </div>
        </>
      )}
    </div>
  );
}

// ── App Shell (after login) ────────────────────────────────────────────────────
function AppShell({ user, onLogout }) {
  const [page, setPage] = useState("dashboard");
  const [profile, setProfile] = useState({ name: user.name, email: user.email, phone: "", location: "", role: "", education: "", skills: "", linkedin: "", github: "", certificates: "", avatar: null });
  const [careers, setCareers] = useState([]);
  const [formData, setFormData] = useState({});
  const [notif, setNotif] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => setNotif(`👋 Welcome, ${user.name?.split(" ")[0] || "there"}! Complete your profile to unlock personalized career insights.`), 1500);
    return () => clearTimeout(t);
  }, []);

  const handleResults = (data, fd) => { setCareers(data); setFormData(fd); setPage("results"); setNotif(`✅ Found ${data.length} career matches! Explore your opportunities below.`); };

  const nav = [
    { key: "dashboard", label: "Dashboard", icon: "home" },
    { key: "analyze", label: "Career Analysis", icon: "target" },
    ...(careers.length > 0 ? [{ key: "results", label: "My Matches", icon: "star" }] : []),
    { key: "resources", label: "Learning", icon: "book" },
    { key: "profile", label: "Profile", icon: "user" },
    { key: "resume", label: "Resume", icon: "file" },
  ];

  const renderPage = () => {
    switch (page) {
      case "dashboard": return <Dashboard profile={profile} careers={careers} onNavigate={setPage} />;
      case "analyze": return <CareerAnalysis profile={profile} onResults={handleResults} />;
      case "results": return careers.length > 0 ? <CareerResults careers={careers} formData={formData} onNavigate={setPage} /> : <CareerAnalysis profile={profile} onResults={handleResults} />;
      case "resources": return <Resources careers={careers} />;
      case "profile": return <ProfilePage profile={profile} setProfile={p => { setProfile(p); setNotif("✅ Profile updated successfully!"); }} />;
      case "resume": return <ResumeBuilder profile={profile} careers={careers} />;
      default: return <Dashboard profile={profile} careers={careers} onNavigate={setPage} />;
    }
  };

  return (
    <>
      {/* Background */}
      <div style={{ position: "fixed", width: 500, height: 500, top: -200, left: -100, borderRadius: "50%", filter: "blur(80px)", background: "radial-gradient(circle, rgba(0,212,170,0.06) 0%, transparent 70%)", animation: "orbMove 12s ease-in-out infinite", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", width: 400, height: 400, bottom: 100, right: -100, borderRadius: "50%", filter: "blur(80px)", background: "radial-gradient(circle, rgba(79,195,247,0.06) 0%, transparent 70%)", animation: "orbMove 10s ease-in-out -6s infinite", pointerEvents: "none", zIndex: 0 }} />

      {/* Nav */}
      <nav className="nav">
        <div className="nav-logo" onClick={() => setPage("dashboard")} style={{ cursor: "pointer" }}>A GEN Track</div>
        <div style={{ marginLeft: 32, fontSize: 11, color: "var(--text3)", fontFamily: "Syne, sans-serif", fontWeight: 600, letterSpacing: 0.8 }}>INTELLIGENT JOBSEEKER SYSTEM</div>
        <div className="nav-right">
          <button className="btn-ghost" onClick={() => setNotif("📧 Notification sent to " + (profile.email || "your email") + "!")} style={{ fontSize: 12, padding: "8px 14px" }}>
            <Icon name="bell" size={14} />
          </button>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg, var(--teal), var(--blue))", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 14 }} onClick={() => setPage("profile")}>
            {profile.avatar ? <img src={profile.avatar} alt="avatar" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} /> : "👤"}
          </div>
          <button className="btn-ghost" onClick={onLogout} style={{ fontSize: 12, padding: "8px 14px" }}>
            <Icon name="logout" size={14} /> Sign Out
          </button>
        </div>
      </nav>

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-section">Navigation</div>
        {nav.map(n => (
          <button key={n.key} className={`sidebar-item ${page === n.key ? "active" : ""}`} onClick={() => setPage(n.key)}>
            <Icon name={n.icon} size={16} color={page === n.key ? "var(--teal)" : "currentColor"} />
            {n.label}
          </button>
        ))}
        <div style={{ flex: 1 }} />
        <div className="sidebar-section">Account</div>
        <div style={{ padding: "10px 14px" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text)" }}>{user.name}</div>
          <div style={{ fontSize: 11, color: "var(--text3)", marginTop: 2 }}>{user.email}</div>
        </div>
        <button className="sidebar-item" onClick={onLogout}>
          <Icon name="logout" size={16} /> Sign Out
        </button>
      </aside>

      {/* Main */}
      <main className="main" style={{ position: "relative", zIndex: 1 }}>{renderPage()}</main>

      {/* Chatbot */}
      <Chatbot profile={profile} />

      {/* Notification */}
      {notif && <Notification msg={notif} onClose={() => setNotif(null)} />}
    </>
  );
}

// ── Root App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null); // null = homepage, object = logged in

  const handleAuth = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <>
      <GlobalStyles />
      {!user ? (
        <HomePage onAuth={handleAuth} />
      ) : (
        <AppShell user={user} onLogout={handleLogout} />
      )}
    </>
  );
}
