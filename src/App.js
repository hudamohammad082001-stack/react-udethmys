import React, { useState, useEffect } from 'react';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
  Tooltip,
  LineChart,
  Line,
  PieChart,
  Pie,
} from 'recharts';

// ─── COLOR SYSTEM ───────────────────────────────────────────────
const C = {
  bg: '#020c1b',
  surface: '#071526',
  card: '#0b1f38',
  cyan: '#00d4ff',
  gold: '#f0c040',
  win: '#00e87a',
  lose: '#ff3355',
  text: '#ddeeff',
  sec: '#4a7a9b',
  dim: '#0d2040',
  border: 'rgba(0,212,255,0.12)',
  borderHi: 'rgba(0,212,255,0.35)',
  purple: '#a855f7',
};
const glow = (col, px = 8) => `0 0 ${px}px ${col}55, 0 0 ${px * 3}px ${col}22`;

// ─── DATA ───────────────────────────────────────────────────────
const PAIRS_REF = [
  { asset: 'GOLD', type: 'Logam', mult: 100, margin: 1 },
  { asset: 'BTC', type: 'Kripto', mult: 1, margin: 0.5 },
  { asset: 'ETH', type: 'Kripto', mult: 1, margin: 0.5 },
  { asset: 'OIL', type: 'Energi', mult: 10, margin: 2 },
];

const INIT_TRADES = [
  {
    id: 1,
    txId: '20260528-GOLD-001',
    dt: '28/05 05:22',
    pair: 'GOLD',
    dir: 'SELL',
    out: '-',
    lot: 0.01,
    entry: 4545.25,
    sl: 4560.25,
    tp: 4495.25,
    exit: 4560.28,
    gap: 15.03,
    pl: -15.03,
    status: 'LOSE',
    notes: '',
  },
  {
    id: 2,
    txId: '20260528-GOLD-002',
    dt: '28/05 05:22',
    pair: 'GOLD',
    dir: 'SELL',
    out: '-',
    lot: 0.01,
    entry: 4509.82,
    sl: 4519.82,
    tp: 4479.82,
    exit: 4519.96,
    gap: 10.14,
    pl: -10.14,
    status: 'LOSE',
    notes: '',
  },
  {
    id: 3,
    txId: '20260528-GOLD-003',
    dt: '28/05 05:22',
    pair: 'GOLD',
    dir: 'BUY',
    out: '-',
    lot: 0.01,
    entry: 4546.48,
    sl: 4541.48,
    tp: 4596.48,
    exit: 4540.88,
    gap: 5.6,
    pl: -5.6,
    status: 'LOSE',
    notes: '',
  },
  {
    id: 4,
    txId: '20260528-GOLD-004',
    dt: '28/05 05:22',
    pair: 'GOLD',
    dir: 'SELL',
    out: '-',
    lot: 0.01,
    entry: 4538.17,
    sl: 4543.17,
    tp: 4518.17,
    exit: 4543.21,
    gap: 5.04,
    pl: -5.04,
    status: 'LOSE',
    notes: '',
  },
  {
    id: 5,
    txId: '20260528-GOLD-005',
    dt: '28/05 05:22',
    pair: 'GOLD',
    dir: 'SELL',
    out: '+',
    lot: 0.01,
    entry: 4529.36,
    sl: 4519.36,
    tp: 4479.36,
    exit: 4519.39,
    gap: 9.97,
    pl: 9.97,
    status: 'WIN',
    notes: '',
  },
  {
    id: 6,
    txId: '20260528-GOLD-000',
    dt: '28/05 05:47',
    pair: 'GOLD',
    dir: 'SELL',
    out: '+',
    lot: 0.02,
    entry: 4529.52,
    sl: 4519.52,
    tp: 4479.51,
    exit: 4504.58,
    gap: 24.94,
    pl: 49.88,
    status: 'WIN',
    notes: '',
  },
  {
    id: 7,
    txId: '20260528-BTC-001',
    dt: '28/05 06:14',
    pair: 'BTC',
    dir: 'BUY',
    out: '+',
    lot: 0.01,
    entry: 4517.15,
    sl: 4542.18,
    tp: 4600,
    exit: 4542.11,
    gap: 24.96,
    pl: 0.25,
    status: 'WIN',
    notes: '',
  },
  {
    id: 8,
    txId: '20260528-BTC-002',
    dt: '28/05 06:14',
    pair: 'BTC',
    dir: 'BUY',
    out: '+',
    lot: 0.02,
    entry: 4518.71,
    sl: 4543.75,
    tp: 4600,
    exit: 4543.73,
    gap: 25.02,
    pl: 0.5,
    status: 'WIN',
    notes: '',
  },
  {
    id: 9,
    txId: '20260528-BTC-003',
    dt: '28/05 06:15',
    pair: 'BTC',
    dir: 'BUY',
    out: '+',
    lot: 0.02,
    entry: 75000,
    sl: 0,
    tp: 0,
    exit: 76000,
    gap: 1000,
    pl: 20,
    status: 'WIN',
    notes: '',
  },
  {
    id: 10,
    txId: '20260528-BTC-006',
    dt: '28/05 06:15',
    pair: 'BTC',
    dir: 'SELL',
    out: '-',
    lot: 0.5,
    entry: 75000,
    sl: 0,
    tp: 0,
    exit: 76000,
    gap: 1000,
    pl: -500,
    status: 'LOSE',
    notes: '',
  },
];

const INIT_CAPITAL = [
  {
    id: 1,
    date: '26/05/2026',
    type: 'Deposit',
    amount: 1000,
    note: 'Modal Awal',
  },
  {
    id: 2,
    date: '27/05/2026',
    type: 'Deposit',
    amount: 500,
    note: 'Modal Awal',
  },
  {
    id: 3,
    date: '28/05/2026',
    type: 'Deposit',
    amount: 200,
    note: 'Modal Awal',
  },
  {
    id: 4,
    date: '29/05/2026',
    type: 'Deposit',
    amount: 100,
    note: 'Modal Awal',
  },
];

// ─── REUSABLE COMPONENTS ─────────────────────────────────────────
function GlassCard({ children, style = {}, glowColor }) {
  return (
    <div
      style={{
        background:
          'linear-gradient(145deg, rgba(11,31,56,0.95) 0%, rgba(7,21,38,0.98) 100%)',
        border: `1px solid ${C.border}`,
        borderRadius: 16,
        padding: 16,
        boxShadow: glowColor
          ? `0 0 24px ${glowColor}22, 0 4px 32px rgba(0,0,0,0.5)`
          : '0 4px 32px rgba(0,0,0,0.5)',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div
      style={{
        color: C.sec,
        fontSize: 10,
        letterSpacing: 2,
        textTransform: 'uppercase',
        marginBottom: 12,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
      }}
    >
      <div
        style={{
          flex: 1,
          height: 1,
          background: `linear-gradient(90deg, ${C.border}, transparent)`,
        }}
      />
      {children}
      <div
        style={{
          flex: 1,
          height: 1,
          background: `linear-gradient(270deg, ${C.border}, transparent)`,
        }}
      />
    </div>
  );
}

function WinBadge({ status }) {
  const isWin = status === 'WIN';
  return (
    <span
      style={{
        background: isWin ? 'rgba(0,232,122,0.12)' : 'rgba(255,51,85,0.12)',
        color: isWin ? C.win : C.lose,
        border: `1px solid ${isWin ? C.win : C.lose}44`,
        borderRadius: 6,
        padding: '2px 8px',
        fontSize: 10,
        fontWeight: 700,
        letterSpacing: 1,
        fontFamily: "'Share Tech Mono', monospace",
      }}
    >
      {isWin ? '● WIN' : '● LOSE'}
    </span>
  );
}

function PosBadge({ dir, out }) {
  const isWin = out === '+';
  return (
    <span
      style={{
        background: isWin ? 'rgba(0,212,255,0.10)' : 'rgba(240,192,64,0.10)',
        color: isWin ? C.cyan : C.gold,
        border: `1px solid ${isWin ? C.cyan : C.gold}33`,
        borderRadius: 6,
        padding: '2px 7px',
        fontSize: 10,
        fontWeight: 700,
        letterSpacing: 0.5,
      }}
    >
      {dir}
      {out}
    </span>
  );
}

function StyledInput({ label, ...props }) {
  return (
    <div>
      {label && (
        <div
          style={{
            color: C.sec,
            fontSize: 10,
            letterSpacing: 1,
            marginBottom: 6,
            textTransform: 'uppercase',
          }}
        >
          {label}
        </div>
      )}
      <input
        {...props}
        style={{
          background: 'rgba(0,212,255,0.05)',
          border: `1px solid ${C.border}`,
          borderRadius: 10,
          padding: '10px 12px',
          color: C.text,
          fontSize: 13,
          width: '100%',
          outline: 'none',
          fontFamily: "'Rajdhani', sans-serif",
          transition: 'border-color 0.2s',
          ...props.style,
        }}
      />
    </div>
  );
}

function ToggleGroup({ label, options, value, onChange, colors = {} }) {
  return (
    <div>
      {label && (
        <div
          style={{
            color: C.sec,
            fontSize: 10,
            letterSpacing: 1,
            marginBottom: 6,
            textTransform: 'uppercase',
          }}
        >
          {label}
        </div>
      )}
      <div style={{ display: 'flex', gap: 6 }}>
        {options.map((o) => {
          const active = value === o;
          const col = colors[o] || C.cyan;
          return (
            <button
              key={o}
              onClick={() => onChange(o)}
              style={{
                flex: 1,
                padding: '9px 4px',
                borderRadius: 10,
                cursor: 'pointer',
                border: `1px solid ${active ? col : C.border}`,
                background: active ? `${col}18` : 'transparent',
                color: active ? col : C.sec,
                fontSize: 12,
                fontWeight: active ? 700 : 400,
                transition: 'all 0.15s',
              }}
            >
              {o}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function PrimaryBtn({ children, onClick, color = C.cyan }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: `linear-gradient(135deg, ${color}30, ${color}15)`,
        border: `1px solid ${color}80`,
        borderRadius: 12,
        padding: '13px',
        color: C.text,
        fontSize: 14,
        fontWeight: 700,
        cursor: 'pointer',
        width: '100%',
        fontFamily: "'Rajdhani', sans-serif",
        letterSpacing: 1,
        boxShadow: `0 0 20px ${color}30`,
        transition: 'all 0.2s',
      }}
    >
      {children}
    </button>
  );
}

function FAB({ onClick, color = C.cyan, children = '+' }) {
  return (
    <button
      onClick={onClick}
      style={{
        position: 'fixed',
        bottom: 88,
        right: 20,
        width: 54,
        height: 54,
        borderRadius: '50%',
        background: `linear-gradient(135deg, ${color}cc, ${color}66)`,
        border: `1px solid ${color}`,
        color: '#000',
        fontSize: 22,
        fontWeight: 900,
        cursor: 'pointer',
        boxShadow: glow(color, 10),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 40,
      }}
    >
      {children}
    </button>
  );
}

function BottomSheet({ title, color = C.cyan, onClose, children }) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,5,15,0.88)',
        zIndex: 50,
        display: 'flex',
        alignItems: 'flex-end',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 480,
          margin: '0 auto',
          background: C.surface,
          borderRadius: '24px 24px 0 0',
          border: `1px solid ${C.border}`,
          padding: '20px 20px 32px',
          maxHeight: '88vh',
          overflowY: 'auto',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 20,
          }}
        >
          <span
            style={{
              color,
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 2,
            }}
          >
            {title}
          </span>
          <button
            onClick={onClose}
            style={{
              color: C.sec,
              background: 'rgba(255,255,255,0.05)',
              border: `1px solid ${C.border}`,
              borderRadius: 8,
              width: 30,
              height: 30,
              cursor: 'pointer',
              fontSize: 14,
            }}
          >
            ✕
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {children}
        </div>
      </div>
    </div>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────
function Dashboard({ trades, capital }) {
  const totalDep = capital
    .filter((c) => c.type === 'Deposit')
    .reduce((s, c) => s + c.amount, 0);
  const totalWith = capital
    .filter((c) => c.type === 'Withdraw')
    .reduce((s, c) => s + c.amount, 0);
  const totalPL = parseFloat(trades.reduce((s, t) => s + t.pl, 0).toFixed(2));
  const equity = parseFloat((totalDep - totalWith + totalPL).toFixed(2));
  const wins = trades.filter((t) => t.status === 'WIN').length;
  const losses = trades.filter((t) => t.status === 'LOSE').length;
  const winRate = trades.length ? (wins / trades.length) * 100 : 0;

  const pairData = PAIRS_REF.map((p) => {
    const pt = trades.filter((t) => t.pair === p.asset);
    const pw = pt.filter((t) => t.status === 'WIN').length;
    const ppl = parseFloat(pt.reduce((s, t) => s + t.pl, 0).toFixed(2));
    return {
      name: p.asset,
      pl: ppl,
      wr: pt.length ? Math.round((pw / pt.length) * 100) : 0,
      count: pt.length,
    };
  }).filter((p) => p.count > 0);

  const recent = [...trades].sort((a, b) => b.id - a.id).slice(0, 5);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Equity Hero Card */}
      <div
        style={{
          borderRadius: 20,
          padding: '28px 20px',
          textAlign: 'center',
          background:
            'linear-gradient(145deg, rgba(0,212,255,0.08) 0%, rgba(2,12,27,0.98) 60%, rgba(240,192,64,0.05) 100%)',
          border: `1px solid ${
            equity >= 0 ? 'rgba(0,232,122,0.3)' : 'rgba(255,51,85,0.3)'
          }`,
          boxShadow:
            equity >= 0
              ? `0 0 40px rgba(0,232,122,0.10)`
              : `0 0 40px rgba(255,51,85,0.10)`,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -20,
            right: -20,
            width: 100,
            height: 100,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${
              equity >= 0 ? C.win : C.lose
            }15, transparent)`,
          }}
        />
        <div
          style={{
            color: C.sec,
            fontSize: 10,
            letterSpacing: 3,
            marginBottom: 10,
          }}
        >
          TOTAL EQUITY
        </div>
        <div
          style={{
            color: equity >= 0 ? C.win : C.lose,
            fontSize: 38,
            fontWeight: 900,
            fontFamily: "'Orbitron', sans-serif",
            letterSpacing: 1,
            textShadow: glow(equity >= 0 ? C.win : C.lose, 8),
          }}
        >
          ${equity.toFixed(2)}
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 20,
            marginTop: 14,
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <div style={{ color: C.sec, fontSize: 9, letterSpacing: 1 }}>
              MODAL
            </div>
            <div style={{ color: C.text, fontSize: 14, fontWeight: 600 }}>
              ${totalDep - totalWith}
            </div>
          </div>
          <div style={{ width: 1, background: C.border }} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ color: C.sec, fontSize: 9, letterSpacing: 1 }}>
              NET P&L
            </div>
            <div
              style={{
                color: totalPL >= 0 ? C.win : C.lose,
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              {totalPL >= 0 ? '+' : ''}
              {totalPL.toFixed(2)}
            </div>
          </div>
          <div style={{ width: 1, background: C.border }} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ color: C.sec, fontSize: 9, letterSpacing: 1 }}>
              WIN RATE
            </div>
            <div
              style={{
                color: winRate >= 50 ? C.win : C.lose,
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              {winRate.toFixed(1)}%
            </div>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ display: 'flex', gap: 10 }}>
        {[
          { label: 'Total Trade', value: trades.length, color: C.cyan },
          { label: 'WIN', value: wins, sub: 'transaksi', color: C.win },
          { label: 'LOSE', value: losses, sub: 'transaksi', color: C.lose },
        ].map((s) => (
          <GlassCard
            key={s.label}
            style={{ flex: 1, textAlign: 'center', padding: '12px 8px' }}
          >
            <div
              style={{
                color: C.sec,
                fontSize: 9,
                letterSpacing: 1,
                textTransform: 'uppercase',
              }}
            >
              {s.label}
            </div>
            <div
              style={{
                color: s.color,
                fontSize: 22,
                fontWeight: 800,
                fontFamily: "'Orbitron'",
                marginTop: 4,
                textShadow: glow(s.color, 4),
              }}
            >
              {s.value}
            </div>
            {s.sub && <div style={{ color: C.sec, fontSize: 9 }}>{s.sub}</div>}
          </GlassCard>
        ))}
      </div>

      {/* Win Rate Progress */}
      <GlassCard>
        <SectionLabel>Win Rate Gauge</SectionLabel>
        <div
          style={{
            marginBottom: 8,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ color: C.sec, fontSize: 11 }}>0%</span>
          <span
            style={{
              color: winRate >= 50 ? C.win : C.lose,
              fontFamily: "'Orbitron'",
              fontWeight: 700,
              fontSize: 16,
            }}
          >
            {winRate.toFixed(1)}%
          </span>
          <span style={{ color: C.sec, fontSize: 11 }}>100%</span>
        </div>
        <div
          style={{
            height: 8,
            background: C.dim,
            borderRadius: 4,
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <div
            style={{
              width: '50%',
              height: '100%',
              background: C.dim,
              position: 'absolute',
              right: 0,
              borderLeft: `1px dashed ${C.border}`,
            }}
          />
          <div
            style={{
              width: `${Math.min(winRate, 100)}%`,
              height: '100%',
              background: `linear-gradient(90deg, ${
                winRate >= 50 ? C.win : C.lose
              }88, ${winRate >= 50 ? C.win : C.lose})`,
              borderRadius: 4,
              transition: 'width 0.5s ease',
              boxShadow: glow(winRate >= 50 ? C.win : C.lose, 4),
            }}
          />
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: 8,
          }}
        >
          <span style={{ color: C.lose, fontSize: 11 }}>Below Target</span>
          <span style={{ color: C.sec, fontSize: 10 }}>Target: 50%</span>
          <span style={{ color: C.win, fontSize: 11 }}>Above Target</span>
        </div>
      </GlassCard>

      {/* P&L Chart */}
      <GlassCard>
        <SectionLabel>P&L per Pair</SectionLabel>
        <ResponsiveContainer width="100%" height={110}>
          <BarChart
            data={pairData}
            barCategoryGap="35%"
            margin={{ top: 5, right: 5, bottom: 0, left: 5 }}
          >
            <XAxis
              dataKey="name"
              tick={{ fill: C.sec, fontSize: 11, fontFamily: 'Rajdhani' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                background: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 10,
                color: C.text,
                fontSize: 12,
                fontFamily: 'Rajdhani',
              }}
              formatter={(v) => [`$${v}`, 'P&L']}
              cursor={{ fill: 'rgba(0,212,255,0.05)' }}
            />
            <Bar dataKey="pl" radius={[6, 6, 0, 0]}>
              {pairData.map((entry, i) => (
                <Cell
                  key={i}
                  fill={entry.pl >= 0 ? C.win : C.lose}
                  opacity={0.8}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </GlassCard>

      {/* Pair Breakdown */}
      <GlassCard>
        <SectionLabel>Performa Pair</SectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {pairData.map((p) => (
            <div
              key={p.name}
              style={{ display: 'flex', alignItems: 'center', gap: 10 }}
            >
              <span
                style={{
                  color: C.gold,
                  fontWeight: 700,
                  fontFamily: "'Orbitron'",
                  fontSize: 11,
                  width: 38,
                }}
              >
                {p.name}
              </span>
              <div
                style={{
                  flex: 1,
                  height: 5,
                  background: C.dim,
                  borderRadius: 3,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${p.wr}%`,
                    height: '100%',
                    background: p.wr >= 50 ? C.win : C.lose,
                    borderRadius: 3,
                    boxShadow: glow(p.wr >= 50 ? C.win : C.lose, 3),
                  }}
                />
              </div>
              <span
                style={{
                  color: C.sec,
                  fontSize: 10,
                  width: 32,
                  textAlign: 'right',
                }}
              >
                {p.wr}%
              </span>
              <span
                style={{
                  color: p.pl >= 0 ? C.win : C.lose,
                  fontWeight: 700,
                  fontSize: 12,
                  width: 64,
                  textAlign: 'right',
                  fontFamily: "'Share Tech Mono'",
                }}
              >
                {p.pl >= 0 ? '+' : ''}
                {p.pl.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Recent Trades */}
      <GlassCard>
        <SectionLabel>Transaksi Terakhir</SectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {recent.map((t) => (
            <div
              key={t.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 12px',
                background: 'rgba(0,212,255,0.03)',
                border: `1px solid ${C.border}`,
                borderRadius: 10,
              }}
            >
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <div>
                  <div
                    style={{
                      display: 'flex',
                      gap: 5,
                      alignItems: 'center',
                      marginBottom: 3,
                    }}
                  >
                    <span
                      style={{
                        color: C.gold,
                        fontFamily: "'Orbitron'",
                        fontSize: 11,
                        fontWeight: 700,
                      }}
                    >
                      {t.pair}
                    </span>
                    <PosBadge dir={t.dir} out={t.out} />
                  </div>
                  <span style={{ color: C.sec, fontSize: 9 }}>{t.dt}</span>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div
                  style={{
                    color: t.pl >= 0 ? C.win : C.lose,
                    fontWeight: 800,
                    fontSize: 15,
                    fontFamily: "'Orbitron'",
                  }}
                >
                  {t.pl >= 0 ? '+' : ''}
                  {t.pl.toFixed(2)}
                </div>
                <WinBadge status={t.status} />
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

// ─── JOURNAL ─────────────────────────────────────────────────────
function Journal({ trades, setTrades }) {
  const [filterPair, setFilterPair] = useState('ALL');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    pair: 'GOLD',
    dir: 'SELL',
    out: '+',
    lot: '0.01',
    entry: '',
    sl: '',
    tp: '',
    exit: '',
    notes: '',
  });

  const filtered = trades
    .filter(
      (t) =>
        (filterPair === 'ALL' || t.pair === filterPair) &&
        (filterStatus === 'ALL' || t.status === filterStatus)
    )
    .sort((a, b) => b.id - a.id);

  const pRef = PAIRS_REF.find((p) => p.asset === form.pair) || PAIRS_REF[0];
  const gap =
    form.entry && form.exit
      ? Math.abs(parseFloat(form.exit) - parseFloat(form.entry))
      : 0;
  const estPL =
    gap * (parseFloat(form.lot) || 0) * pRef.mult * (form.out === '+' ? 1 : -1);

  const handleAdd = () => {
    if (!form.entry || !form.exit || !form.lot) return;
    const status = form.out === '+' ? 'WIN' : 'LOSE';
    const now = new Date();
    const dt = `${now.getDate().toString().padStart(2, '0')}/${(
      now.getMonth() + 1
    )
      .toString()
      .padStart(2, '0')} ${now.getHours().toString().padStart(2, '0')}:${now
      .getMinutes()
      .toString()
      .padStart(2, '0')}`;
    const nextId = Math.max(0, ...trades.map((t) => t.id)) + 1;
    const count = trades.filter((t) => t.pair === form.pair).length + 1;
    const txId = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(
      2,
      '0'
    )}${String(now.getDate()).padStart(2, '0')}-${form.pair}-${String(
      count
    ).padStart(3, '0')}`;
    setTrades((prev) => [
      ...prev,
      {
        id: nextId,
        txId,
        dt,
        pair: form.pair,
        dir: form.dir,
        out: form.out,
        lot: parseFloat(form.lot),
        entry: parseFloat(form.entry),
        sl: parseFloat(form.sl) || 0,
        tp: parseFloat(form.tp) || 0,
        exit: parseFloat(form.exit),
        gap: parseFloat(gap.toFixed(2)),
        pl: parseFloat(estPL.toFixed(4)),
        status,
        notes: form.notes,
      },
    ]);
    setShowForm(false);
    setForm({
      pair: 'GOLD',
      dir: 'SELL',
      out: '+',
      lot: '0.01',
      entry: '',
      sl: '',
      tp: '',
      exit: '',
      notes: '',
    });
  };

  return (
    <div>
      {/* Filter Pills */}
      <div
        style={{ display: 'flex', gap: 6, marginBottom: 10, flexWrap: 'wrap' }}
      >
        {['ALL', 'GOLD', 'BTC', 'ETH', 'OIL'].map((p) => (
          <button
            key={p}
            onClick={() => setFilterPair(p)}
            style={{
              padding: '5px 12px',
              borderRadius: 20,
              cursor: 'pointer',
              border: `1px solid ${filterPair === p ? C.cyan : C.border}`,
              background: filterPair === p ? `${C.cyan}18` : 'transparent',
              color: filterPair === p ? C.cyan : C.sec,
              fontSize: 11,
              fontWeight: filterPair === p ? 700 : 400,
            }}
          >
            {p}
          </button>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
        {[
          ['ALL', C.cyan],
          ['WIN', C.win],
          ['LOSE', C.lose],
        ].map(([s, col]) => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            style={{
              padding: '5px 14px',
              borderRadius: 20,
              cursor: 'pointer',
              border: `1px solid ${filterStatus === s ? col : C.border}`,
              background: filterStatus === s ? `${col}18` : 'transparent',
              color: filterStatus === s ? col : C.sec,
              fontSize: 11,
              fontWeight: filterStatus === s ? 700 : 400,
            }}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Trade Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {filtered.map((t) => (
          <GlassCard key={t.id} style={{ padding: '14px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: 10,
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    gap: 6,
                    alignItems: 'center',
                    marginBottom: 3,
                  }}
                >
                  <span
                    style={{
                      color: C.gold,
                      fontFamily: "'Orbitron'",
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    {t.pair}
                  </span>
                  <PosBadge dir={t.dir} out={t.out} />
                </div>
                <div
                  style={{
                    color: C.sec,
                    fontSize: 9,
                    fontFamily: "'Share Tech Mono'",
                  }}
                >
                  {t.txId}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div
                  style={{
                    color: t.pl >= 0 ? C.win : C.lose,
                    fontWeight: 900,
                    fontSize: 17,
                    fontFamily: "'Orbitron'",
                    textShadow: glow(t.pl >= 0 ? C.win : C.lose, 4),
                  }}
                >
                  {t.pl >= 0 ? '+' : ''}
                  {t.pl.toFixed(2)}
                </div>
                <WinBadge status={t.status} />
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: 6,
                marginBottom: 10,
              }}
            >
              {[
                ['Entry', t.entry],
                ['SL', t.sl],
                ['TP', t.tp],
                ['Exit', t.exit],
              ].map(([lbl, val]) => (
                <div
                  key={lbl}
                  style={{
                    textAlign: 'center',
                    background: 'rgba(0,212,255,0.04)',
                    borderRadius: 8,
                    padding: '5px 2px',
                    border: `1px solid ${C.border}`,
                  }}
                >
                  <div
                    style={{ color: C.sec, fontSize: 8, letterSpacing: 0.5 }}
                  >
                    {lbl}
                  </div>
                  <div
                    style={{
                      color: C.text,
                      fontSize: 10,
                      fontFamily: "'Share Tech Mono'",
                      marginTop: 1,
                    }}
                  >
                    {val || '—'}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span style={{ color: C.sec, fontSize: 9 }}>{t.dt}</span>
              <div style={{ display: 'flex', gap: 10 }}>
                <span style={{ color: C.sec, fontSize: 9 }}>
                  Lot: <span style={{ color: C.text }}>{t.lot}</span>
                </span>
                <span style={{ color: C.sec, fontSize: 9 }}>
                  Gap: <span style={{ color: C.cyan }}>{t.gap}</span>
                </span>
              </div>
            </div>
            {t.notes && (
              <div
                style={{
                  color: C.sec,
                  fontSize: 10,
                  marginTop: 6,
                  padding: '4px 8px',
                  background: 'rgba(255,255,255,0.03)',
                  borderRadius: 6,
                  borderLeft: `2px solid ${C.gold}44`,
                }}
              >
                {t.notes}
              </div>
            )}
          </GlassCard>
        ))}
        {filtered.length === 0 && (
          <div
            style={{
              textAlign: 'center',
              padding: 40,
              color: C.sec,
              fontSize: 13,
            }}
          >
            <div style={{ fontSize: 32, marginBottom: 8 }}>📭</div>
            Tidak ada data trade
          </div>
        )}
      </div>

      {/* Add Trade Sheet */}
      {showForm && (
        <BottomSheet
          title="TAMBAH TRADE"
          color={C.cyan}
          onClose={() => setShowForm(false)}
        >
          <ToggleGroup
            label="Pair"
            options={['GOLD', 'BTC', 'ETH', 'OIL']}
            value={form.pair}
            onChange={(v) => setForm((f) => ({ ...f, pair: v }))}
            colors={{
              GOLD: C.gold,
              BTC: C.cyan,
              ETH: C.purple,
              OIL: '#f97316',
            }}
          />
          <div
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}
          >
            <ToggleGroup
              label="Arah"
              options={['BUY', 'SELL']}
              value={form.dir}
              onChange={(v) => setForm((f) => ({ ...f, dir: v }))}
              colors={{ BUY: C.win, SELL: C.lose }}
            />
            <ToggleGroup
              label="Hasil"
              options={['+', '-']}
              value={form.out}
              onChange={(v) => setForm((f) => ({ ...f, out: v }))}
              colors={{ '+': C.win, '-': C.lose }}
            />
          </div>
          <StyledInput
            label="Lot Size"
            type="number"
            step="0.01"
            value={form.lot}
            onChange={(e) => setForm((f) => ({ ...f, lot: e.target.value }))}
            placeholder="0.01"
          />
          <div
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}
          >
            <StyledInput
              label="Entry"
              type="number"
              step="0.01"
              value={form.entry}
              onChange={(e) =>
                setForm((f) => ({ ...f, entry: e.target.value }))
              }
              placeholder="0"
            />
            <StyledInput
              label="Exit"
              type="number"
              step="0.01"
              value={form.exit}
              onChange={(e) => setForm((f) => ({ ...f, exit: e.target.value }))}
              placeholder="0"
            />
            <StyledInput
              label="Stop Loss"
              type="number"
              step="0.01"
              value={form.sl}
              onChange={(e) => setForm((f) => ({ ...f, sl: e.target.value }))}
              placeholder="0"
            />
            <StyledInput
              label="Take Profit"
              type="number"
              step="0.01"
              value={form.tp}
              onChange={(e) => setForm((f) => ({ ...f, tp: e.target.value }))}
              placeholder="0"
            />
          </div>

          {/* Preview */}
          {form.entry && form.exit && (
            <div
              style={{
                background: 'rgba(0,212,255,0.06)',
                border: `1px solid ${C.border}`,
                borderRadius: 12,
                padding: 14,
                display: 'flex',
                justifyContent: 'space-around',
              }}
            >
              {[
                { label: 'Gap', value: gap.toFixed(2), color: C.cyan },
                {
                  label: 'Est. P&L',
                  value: (estPL >= 0 ? '+' : '') + estPL.toFixed(2),
                  color: estPL >= 0 ? C.win : C.lose,
                },
                {
                  label: 'Status',
                  value: form.out === '+' ? 'WIN' : 'LOSE',
                  color: form.out === '+' ? C.win : C.lose,
                },
              ].map((item) => (
                <div key={item.label} style={{ textAlign: 'center' }}>
                  <div style={{ color: C.sec, fontSize: 9, letterSpacing: 1 }}>
                    {item.label}
                  </div>
                  <div
                    style={{
                      color: item.color,
                      fontFamily: "'Orbitron'",
                      fontWeight: 700,
                      fontSize: 13,
                      marginTop: 3,
                    }}
                  >
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          <StyledInput
            label="Notes (Opsional)"
            value={form.notes}
            onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
            placeholder="Catatan trade..."
          />
          <PrimaryBtn onClick={handleAdd} color={C.cyan}>
            SIMPAN TRADE
          </PrimaryBtn>
        </BottomSheet>
      )}

      <FAB onClick={() => setShowForm(true)} color={C.cyan} />
    </div>
  );
}

// ─── CAPITAL ──────────────────────────────────────────────────────
function Capital({ capital, setCapital }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ type: 'Deposit', amount: '', note: '' });

  const totalDep = capital
    .filter((c) => c.type === 'Deposit')
    .reduce((s, c) => s + c.amount, 0);
  const totalWith = capital
    .filter((c) => c.type === 'Withdraw')
    .reduce((s, c) => s + c.amount, 0);
  const net = totalDep - totalWith;

  const handleAdd = () => {
    if (!form.amount) return;
    const now = new Date();
    const date = `${String(now.getDate()).padStart(2, '0')}/${String(
      now.getMonth() + 1
    ).padStart(2, '0')}/${now.getFullYear()}`;
    const id = Math.max(0, ...capital.map((c) => c.id)) + 1;
    setCapital((prev) => [
      ...prev,
      {
        id,
        date,
        type: form.type,
        amount: parseFloat(form.amount),
        note: form.note,
      },
    ]);
    setShowForm(false);
    setForm({ type: 'Deposit', amount: '', note: '' });
  };

  return (
    <div>
      {/* Summary */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
        <GlassCard
          style={{ flex: 1, textAlign: 'center', padding: 14 }}
          glowColor={C.win}
        >
          <div style={{ color: C.sec, fontSize: 9, letterSpacing: 1 }}>
            TOTAL DEPOSIT
          </div>
          <div
            style={{
              color: C.win,
              fontFamily: "'Orbitron'",
              fontSize: 18,
              fontWeight: 800,
              marginTop: 4,
            }}
          >
            ${totalDep}
          </div>
        </GlassCard>
        <GlassCard
          style={{ flex: 1, textAlign: 'center', padding: 14 }}
          glowColor={C.lose}
        >
          <div style={{ color: C.sec, fontSize: 9, letterSpacing: 1 }}>
            TOTAL WITHDRAW
          </div>
          <div
            style={{
              color: C.lose,
              fontFamily: "'Orbitron'",
              fontSize: 18,
              fontWeight: 800,
              marginTop: 4,
            }}
          >
            ${totalWith}
          </div>
        </GlassCard>
      </div>

      <GlassCard
        style={{ textAlign: 'center', marginBottom: 14 }}
        glowColor={C.gold}
      >
        <div
          style={{
            color: C.sec,
            fontSize: 10,
            letterSpacing: 2,
            marginBottom: 6,
          }}
        >
          NET MODAL AKTIF
        </div>
        <div
          style={{
            color: C.gold,
            fontFamily: "'Orbitron'",
            fontSize: 30,
            fontWeight: 900,
            textShadow: glow(C.gold, 8),
          }}
        >
          ${net}
        </div>
      </GlassCard>

      {/* Transactions */}
      <GlassCard>
        <SectionLabel>Riwayat Transaksi</SectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[...capital].reverse().map((c) => (
            <div
              key={c.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 12px',
                background: 'rgba(0,212,255,0.03)',
                border: `1px solid ${C.border}`,
                borderRadius: 10,
              }}
            >
              <div>
                <div
                  style={{
                    color: c.type === 'Deposit' ? C.win : C.lose,
                    fontWeight: 700,
                    fontSize: 12,
                  }}
                >
                  {c.type}
                </div>
                <div style={{ color: C.sec, fontSize: 10, marginTop: 2 }}>
                  {c.date} · {c.note}
                </div>
              </div>
              <div
                style={{
                  color: c.type === 'Deposit' ? C.win : C.lose,
                  fontWeight: 800,
                  fontSize: 17,
                  fontFamily: "'Orbitron'",
                }}
              >
                {c.type === 'Deposit' ? '+' : '−'}${c.amount}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Add Capital Sheet */}
      {showForm && (
        <BottomSheet
          title="TAMBAH MODAL"
          color={C.gold}
          onClose={() => setShowForm(false)}
        >
          <ToggleGroup
            label="Tipe Transaksi"
            options={['Deposit', 'Withdraw']}
            value={form.type}
            onChange={(v) => setForm((f) => ({ ...f, type: v }))}
            colors={{ Deposit: C.win, Withdraw: C.lose }}
          />
          <StyledInput
            label="Jumlah ($)"
            type="number"
            value={form.amount}
            onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
            placeholder="0"
          />
          <StyledInput
            label="Keterangan"
            value={form.note}
            onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
            placeholder="Keterangan transaksi..."
          />
          <PrimaryBtn onClick={handleAdd} color={C.gold}>
            SIMPAN TRANSAKSI
          </PrimaryBtn>
        </BottomSheet>
      )}

      <FAB onClick={() => setShowForm(true)} color={C.gold} />
    </div>
  );
}

// ─── PAIR REFERENCE ───────────────────────────────────────────────
function PairRef() {
  const posInfo = [
    { pos: 'BUY+', col: C.win, desc: 'Beli → Harga Naik → Hit TP → WIN' },
    { pos: 'BUY−', col: C.lose, desc: 'Beli → Harga Turun → Hit SL → LOSE' },
    { pos: 'SELL+', col: C.win, desc: 'Jual → Harga Turun → Hit TP → WIN' },
    { pos: 'SELL−', col: C.lose, desc: 'Jual → Harga Naik → Hit SL → LOSE' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <GlassCard>
        <SectionLabel>Daftar Aset Trading</SectionLabel>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr 1fr',
            gap: 6,
            color: C.sec,
            fontSize: 9,
            letterSpacing: 1,
            marginBottom: 10,
            paddingBottom: 8,
            borderBottom: `1px solid ${C.border}`,
          }}
        >
          <span>ASET</span>
          <span>TIPE</span>
          <span style={{ textAlign: 'center' }}>MULT</span>
          <span style={{ textAlign: 'center' }}>MARGIN</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {PAIRS_REF.map((p, i) => (
            <div
              key={p.asset}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr 1fr',
                gap: 6,
                padding: '10px 0',
                borderBottom:
                  i < PAIRS_REF.length - 1 ? `1px solid ${C.border}22` : 'none',
                alignItems: 'center',
              }}
            >
              <span
                style={{
                  color: C.gold,
                  fontWeight: 800,
                  fontFamily: "'Orbitron'",
                  fontSize: 11,
                }}
              >
                {p.asset}
              </span>
              <span style={{ color: C.text, fontSize: 11 }}>{p.type}</span>
              <div style={{ textAlign: 'center' }}>
                <span
                  style={{
                    background: 'rgba(0,212,255,0.1)',
                    color: C.cyan,
                    borderRadius: 6,
                    padding: '2px 6px',
                    fontSize: 10,
                    fontWeight: 700,
                  }}
                >
                  {p.mult}×
                </span>
              </div>
              <div style={{ textAlign: 'center' }}>
                <span style={{ color: C.text, fontSize: 11 }}>${p.margin}</span>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      <GlassCard>
        <SectionLabel>Formula P&L</SectionLabel>
        <div
          style={{
            background: 'rgba(0,212,255,0.04)',
            borderRadius: 10,
            padding: 14,
            border: `1px solid ${C.border}`,
            marginBottom: 12,
          }}
        >
          <div
            style={{
              color: C.sec,
              fontSize: 10,
              letterSpacing: 1,
              marginBottom: 8,
            }}
          >
            RUMUS KALKULASI
          </div>
          <div
            style={{
              fontFamily: "'Share Tech Mono'",
              fontSize: 12,
              color: C.cyan,
              lineHeight: 1.8,
            }}
          >
            Gap = |Exit − Entry|
            <br />
            P&L = ±Gap × Lot × Multiplier
          </div>
          <div
            style={{
              color: C.sec,
              fontSize: 10,
              marginTop: 8,
              fontStyle: 'italic',
            }}
          >
            + = WIN (hit TP) · − = LOSE (hit SL)
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {posInfo.map((p) => (
            <div
              key={p.pos}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '8px 10px',
                background: 'rgba(0,212,255,0.03)',
                borderRadius: 8,
                border: `1px solid ${C.border}`,
              }}
            >
              <span
                style={{
                  color: p.col,
                  fontWeight: 700,
                  fontSize: 12,
                  minWidth: 52,
                  fontFamily: "'Share Tech Mono'",
                }}
              >
                {p.pos}
              </span>
              <span style={{ color: C.sec, fontSize: 11, lineHeight: 1.4 }}>
                {p.desc}
              </span>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

// ─── ROOT APP ─────────────────────────────────────────────────────
const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: '⬡' },
  { id: 'journal', label: 'Jurnal', icon: '◈' },
  { id: 'capital', label: 'Modal', icon: '◇' },
  { id: 'pairs', label: 'Referensi', icon: '⊕' },
];

export default function App() {
  const [tab, setTab] = useState('dashboard');
  const [trades, setTrades] = useState(INIT_TRADES);
  const [capital, setCapital] = useState(INIT_CAPITAL);

  const now = new Date();
  const dateStr = now.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return (
    <div
      style={{
        background: C.bg,
        minHeight: '100vh',
        maxWidth: 480,
        margin: '0 auto',
        fontFamily: "'Rajdhani', sans-serif",
        color: C.text,
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@400;600;700&family=Share+Tech+Mono&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        button { font-family: 'Rajdhani', sans-serif; }
        input  { font-family: 'Rajdhani', sans-serif; }
        input::placeholder { color: #1a3a5c; }
        input:focus { border-color: rgba(0,212,255,0.5) !important; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-thumb { background: rgba(0,212,255,0.2); border-radius: 2px; }
        ::-webkit-scrollbar-track { background: transparent; }
      `}</style>

      {/* ── Header ── */}
      <div
        style={{
          padding: '14px 20px 12px',
          background: `linear-gradient(180deg, ${C.bg} 0%, rgba(2,12,27,0.92) 100%)`,
          borderBottom: `1px solid ${C.border}`,
          position: 'sticky',
          top: 0,
          zIndex: 30,
          backdropFilter: 'blur(12px)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: 3,
                textShadow: glow(C.cyan, 4),
              }}
            >
              <span style={{ color: C.cyan }}>ANTI</span>
              <span style={{ color: C.gold }}>PRAKTIS</span>
            </div>
            <div
              style={{
                color: C.sec,
                fontSize: 9,
                letterSpacing: 2,
                marginTop: 1,
              }}
            >
              TRADING JOURNAL v3.0
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div
              style={{
                color: C.text,
                fontSize: 11,
                fontFamily: "'Share Tech Mono'",
              }}
            >
              {dateStr}
            </div>
            <div
              style={{
                color: C.sec,
                fontSize: 9,
                letterSpacing: 1,
                marginTop: 1,
              }}
            >
              {tab.toUpperCase()}
            </div>
          </div>
        </div>
      </div>

      {/* ── Scan line decoration ── */}
      <div
        style={{
          height: 1,
          background: `linear-gradient(90deg, transparent, ${C.cyan}44, transparent)`,
        }}
      />

      {/* ── Page Content ── */}
      <div style={{ padding: '16px 16px 100px' }}>
        {tab === 'dashboard' && <Dashboard trades={trades} capital={capital} />}
        {tab === 'journal' && <Journal trades={trades} setTrades={setTrades} />}
        {tab === 'capital' && (
          <Capital capital={capital} setCapital={setCapital} />
        )}
        {tab === 'pairs' && <PairRef />}
      </div>

      {/* ── Bottom Navigation ── */}
      <div
        style={{
          position: 'fixed',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100%',
          maxWidth: 480,
          background: 'rgba(2,12,27,0.96)',
          backdropFilter: 'blur(20px)',
          borderTop: `1px solid ${C.border}`,
          display: 'flex',
          padding: '8px 0 20px',
          zIndex: 30,
          boxShadow: `0 -8px 32px rgba(0,0,0,0.6)`,
        }}
      >
        {TABS.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 4,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '4px 0',
                transition: 'all 0.2s',
              }}
            >
              <div
                style={{
                  fontSize: 18,
                  color: active ? C.cyan : C.sec,
                  textShadow: active ? glow(C.cyan, 4) : 'none',
                  transition: 'all 0.2s',
                }}
              >
                {t.icon}
              </div>
              <span
                style={{
                  fontSize: 9,
                  letterSpacing: 1,
                  textTransform: 'uppercase',
                  color: active ? C.cyan : C.sec,
                  fontWeight: active ? 700 : 400,
                }}
              >
                {t.label}
              </span>
              {active && (
                <div
                  style={{
                    width: 24,
                    height: 2,
                    background: C.cyan,
                    borderRadius: 1,
                    boxShadow: glow(C.cyan, 3),
                  }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
