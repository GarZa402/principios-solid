"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const principles = [
  {
    letter: "S",
    name: "Single Responsibility",
    desc: "Una clase, una razón para cambiar.",
    status: "soon",
    color: "#64748b",
    accent: "#334155",
  },
  {
    letter: "O",
    name: "Open / Closed",
    desc: "Abierto para extensión, cerrado para modificación.",
    status: "ready",
    color: "#f59e0b",
    accent: "#78350f",
    href: "/components/sections/openClosed",
    emoji: "🔓",
    tag: "Patrón Strategy",
    example: "Calculadora de Descuentos",
  },
  {
    letter: "L",
    name: "Liskov Substitution",
    desc: "Los subtipos deben sustituir a sus tipos base sin romper el programa.",
    status: "ready",
    color: "#22c55e",
    accent: "#14532d",
    href: "/components/sections/liskovSubstitution",
    emoji: "🐦",
    tag: "Herencia segura",
    example: "Jerarquía de Aves",
  },
  {
    letter: "I",
    name: "Interface Segregation",
    desc: "Muchas interfaces específicas, mejor que una general.",
    status: "soon",
    color: "#64748b",
    accent: "#334155",
  },
  {
    letter: "D",
    name: "Dependency Inversion",
    desc: "Depende de abstracciones, no de implementaciones.",
    status: "soon",
    color: "#64748b",
    accent: "#334155",
  },
];

const stats = [
  { value: "5", label: "Principios SOLID" },
  { value: "2", label: "Lecciones activas" },
  { value: "∞", label: "Código más limpio" },
];

export default function SOLIDHome() {
  const [mounted, setMounted] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#07070f",
        color: "#e2e8f0",
        fontFamily: "'Outfit', 'Segoe UI', sans-serif",
        overflowX: "hidden",
        position: "relative",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes floatGlow {
          0%, 100% { transform: translateY(0px) scale(1); opacity: 0.6; }
          50%       { transform: translateY(-12px) scale(1.05); opacity: 1; }
        }
        @keyframes scanline {
          0%   { transform: translateY(-100%); }
          100% { transform: translateY(100vh); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.4; }
        }
        @keyframes borderGlow {
          0%, 100% { box-shadow: 0 0 12px rgba(99,102,241,0.3); }
          50%       { box-shadow: 0 0 28px rgba(99,102,241,0.7); }
        }

        .card-ready {
          transition: transform 0.3s cubic-bezier(.34,1.56,.64,1), box-shadow 0.3s ease;
          cursor: pointer;
        }
        .card-ready:hover {
          transform: translateY(-6px) scale(1.01);
        }
        .card-soon {
          opacity: 0.45;
          cursor: not-allowed;
          filter: grayscale(0.6);
        }
        .letter-badge {
          transition: all 0.3s ease;
        }
        .card-ready:hover .letter-badge {
          transform: scale(1.15) rotate(-3deg);
        }
        .btn-primary {
          transition: all 0.25s ease;
        }
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(0,0,0,0.5);
        }
      `}</style>

      {/* Background grid */}
      <div
        style={{
          position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
          backgroundImage: `
            linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Glow orbs */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
        <div style={{
          position: "absolute", top: "-10%", left: "15%", width: 500, height: 500,
          background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)",
          animation: "floatGlow 8s ease-in-out infinite",
        }} />
        <div style={{
          position: "absolute", bottom: "5%", right: "10%", width: 400, height: 400,
          background: "radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%)",
          animation: "floatGlow 11s ease-in-out infinite reverse",
        }} />
        <div style={{
          position: "absolute", top: "40%", right: "30%", width: 300, height: 300,
          background: "radial-gradient(circle, rgba(34,197,94,0.07) 0%, transparent 70%)",
          animation: "floatGlow 14s ease-in-out infinite",
        }} />
      </div>

      <div style={{ position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto", padding: "60px 24px 80px" }}>

        {/* Top badge */}
        <div
          style={{
            textAlign: "center", marginBottom: 32,
            opacity: mounted ? 1 : 0,
            animation: mounted ? "fadeUp 0.6s ease forwards" : "none",
          }}
        >
          <span style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.3)",
            borderRadius: 999, padding: "6px 18px", fontSize: 12, fontWeight: 600,
            color: "#a5b4fc", letterSpacing: 1.5, textTransform: "uppercase",
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#6366f1", animation: "pulse 2s infinite" }} />
            Serie de Aprendizaje · Principios SOLID
          </span>
        </div>

        {/* Hero title */}
        <div style={{ textAlign: "center", marginBottom: 24, animation: "fadeUp 0.6s 0.1s ease both" }}>
          <h1 style={{
            fontSize: "clamp(52px, 9vw, 96px)", fontWeight: 900, lineHeight: 0.95,
            letterSpacing: "-3px", marginBottom: 0,
          }}>
            {["S","O","L","I","D"].map((l, i) => (
              <span key={l} style={{
                display: "inline-block",
                color: i === 0 ? "#64748b" : i === 1 ? "#f59e0b" : i === 2 ? "#22c55e" : "#64748b",
                marginRight: i < 4 ? "0.04em" : 0,
                opacity: i === 0 || i === 3 || i === 4 ? 0.35 : 1,
                transition: "transform 0.3s ease",
              }}>{l}</span>
            ))}
          </h1>
          <p style={{
            fontSize: "clamp(16px, 2.5vw, 22px)", color: "#475569", marginTop: 20,
            fontWeight: 300, letterSpacing: 0.3, maxWidth: 560, margin: "20px auto 0",
          }}>
            Los 5 principios de diseño de software orientado a objetos que separan el código <em style={{ color: "#94a3b8", fontStyle: "normal", fontWeight: 500 }}>bueno</em> del código <em style={{ color: "#94a3b8", fontStyle: "normal", fontWeight: 500 }}>mantenible</em>.
          </p>
        </div>

        {/* Stats row */}
        <div style={{
          display: "flex", justifyContent: "center", gap: 40,
          marginBottom: 64, animation: "fadeUp 0.6s 0.2s ease both",
        }}>
          {stats.map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 32, fontWeight: 800, color: "#6366f1", fontFamily: "JetBrains Mono, monospace" }}>{s.value}</div>
              <div style={{ fontSize: 12, color: "#475569", fontWeight: 500, marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Principles cards */}
        <div style={{
          display: "flex", flexDirection: "column", gap: 14,
          animation: "fadeUp 0.6s 0.3s ease both",
        }}>
          {principles.map((p, i) => {
            const isReady = p.status === "ready";
            const isHovered = hoveredIdx === i;

            const cardContent = (
              <div
                className={isReady ? "card-ready" : "card-soon"}
                onMouseEnter={() => isReady && setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{
                  display: "grid",
                  gridTemplateColumns: "72px 1fr auto",
                  alignItems: "center",
                  gap: 20,
                  background: isReady
                    ? `linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)`
                    : "rgba(255,255,255,0.01)",
                  border: `1px solid ${isReady && isHovered ? p.color + "60" : "#1e1e2e"}`,
                  borderRadius: 16,
                  padding: "22px 28px",
                  boxShadow: isReady && isHovered ? `0 0 40px ${p.color}18, inset 0 0 40px ${p.color}06` : "none",
                  position: "relative",
                  overflow: "hidden",
                  transition: "border-color 0.3s ease, box-shadow 0.3s ease",
                }}
              >
                {/* Accent line left */}
                {isReady && (
                  <div style={{
                    position: "absolute", left: 0, top: "20%", bottom: "20%",
                    width: 3, borderRadius: 999,
                    background: p.color,
                    opacity: isHovered ? 1 : 0.4,
                    transition: "opacity 0.3s ease",
                  }} />
                )}

                {/* Letter */}
                <div
                  className="letter-badge"
                  style={{
                    width: 64, height: 64, borderRadius: 14,
                    background: isReady ? `${p.color}15` : "#1e1e2e",
                    border: `2px solid ${isReady ? p.color + "40" : "#2a2a3d"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 36, fontWeight: 900, color: isReady ? p.color : "#334155",
                    fontFamily: "JetBrains Mono, monospace",
                    flexShrink: 0,
                  }}
                >
                  {p.letter}
                </div>

                {/* Info */}
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                    <span style={{ fontSize: 17, fontWeight: 700, color: isReady ? "#f1f5f9" : "#334155" }}>
                      {p.name}
                    </span>
                    {isReady && p.tag && (
                      <span style={{
                        fontSize: 10, fontWeight: 700, letterSpacing: 1,
                        background: `${p.color}20`, color: p.color,
                        border: `1px solid ${p.color}40`,
                        borderRadius: 4, padding: "2px 8px",
                      }}>{p.tag}</span>
                    )}
                    {!isReady && (
                      <span style={{
                        fontSize: 10, fontWeight: 700, letterSpacing: 1,
                        background: "#1e1e2e", color: "#475569",
                        border: "1px solid #2a2a3d",
                        borderRadius: 4, padding: "2px 8px",
                      }}>PRÓXIMAMENTE</span>
                    )}
                  </div>
                  <p style={{ color: isReady ? "#64748b" : "#2a2a3d", fontSize: 14, lineHeight: 1.5, margin: 0 }}>
                    {p.desc}
                  </p>
                  {isReady && p.example && (
                    <div style={{ marginTop: 6, fontSize: 12, color: "#475569" }}>
                      <span style={{ color: "#334155" }}>Ejemplo práctico:</span>{" "}
                      <span style={{ color: p.color, fontWeight: 600 }}>{p.emoji} {p.example}</span>
                    </div>
                  )}
                </div>

                {/* CTA */}
                {isReady ? (
                  <div style={{
                    display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6, flexShrink: 0,
                  }}>
                    <div className="btn-primary" style={{
                      background: `linear-gradient(135deg, ${p.color}, ${p.color}bb)`,
                      color: "#07070f", borderRadius: 10,
                      padding: "10px 20px", fontSize: 13, fontWeight: 700,
                      whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 6,
                      boxShadow: `0 4px 20px ${p.color}40`,
                    }}>
                      Ver lección
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </div>
                    <span style={{ fontSize: 11, color: "#334155" }}>Código + Simulador</span>
                  </div>
                ) : (
                  <div style={{
                    padding: "10px 20px", fontSize: 13, fontWeight: 600,
                    color: "#2a2a3d", border: "1px solid #1e1e2e",
                    borderRadius: 10, whiteSpace: "nowrap",
                  }}>
                    Próximamente
                  </div>
                )}
              </div>
            );

            return isReady ? (
              <Link key={p.letter} href={p.href} style={{ textDecoration: "none", display: "block" }}>
                {cardContent}
              </Link>
            ) : (
              <div key={p.letter}>{cardContent}</div>
            );
          })}
        </div>

        {/* Footer */}
        <div style={{
          textAlign: "center", marginTop: 72,
          animation: "fadeUp 0.6s 0.5s ease both",
          borderTop: "1px solid #1e1e2e", paddingTop: 32,
        }}>
          <p style={{ color: "#2a2a3d", fontSize: 13, fontWeight: 500 }}>
            Cada lección incluye:{" "}
            {["Código comentado", "Simulador interactivo", "Diagrama visual", "Comparativa"].map((item, i) => (
              <span key={item}>
                <span style={{ color: "#334155" }}>{item}</span>
                {i < 3 && <span style={{ color: "#1e1e2e", margin: "0 8px" }}>·</span>}
              </span>
            ))}
          </p>
        </div>
      </div>
    </main>
  );
}