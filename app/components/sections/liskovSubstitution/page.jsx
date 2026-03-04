'use client'
import { useState } from "react";

const codeWithoutLSP = `// ❌ SIN Principio de Sustitución de Liskov

class Ave {
  volar() {
    return "🕊️ Volando alto...";
  }
  comer() {
    return "🌾 Comiendo semillas";
  }
}

class Aguila extends Ave {
  volar() {
    return "🦅 Águila planeando a 3000m";
  }
}

class Pinguino extends Ave {
  volar() {
    // ❌ VIOLACIÓN LSP: El pingüino no puede volar
    // pero hereda el método y lanza un error inesperado
    throw new Error("¡Los pingüinos no vuelan!");
  }
  nadar() {
    return "🐧 Nadando a 40km/h";
  }
}

// Función que usa la clase base
function hacerVolarAves(aves) {
  aves.forEach(ave => {
    // ❌ Esto ROMPE cuando llega un Pingüino
    // El código espera que TODA Ave pueda volar
    console.log(ave.volar()); // 💥 Error con Pingüino
  });
}

const aves = [new Aguila(), new Pinguino()];
hacerVolarAves(aves); // 💥 ¡CRASH en Pingüino!`;

const codeWithLSP = `// ✅ CON Principio de Sustitución de Liskov

// Separamos comportamientos en interfaces/clases base
class Ave {
  comer() {
    return "🌾 Comiendo";
  }
}

// Solo aves que vuelan implementan esta clase
class AveVoladora extends Ave {
  volar() {
    return "🕊️ Volando...";
  }
}

// Solo aves que nadan implementan esta clase
class AveNadadora extends Ave {
  nadar() {
    return "🏊 Nadando...";
  }
}

class Aguila extends AveVoladora {
  volar() {
    return "🦅 Águila planeando a 3000m";
  }
}

class Gorrion extends AveVoladora {
  volar() {
    return "🐦 Gorrión revoloteando";
  }
}

class Pinguino extends AveNadadora {
  nadar() {
    return "🐧 Pingüino a 40km/h";
  }
}

// ✅ Cada función solo trabaja con lo que necesita
function hacerVolarAves(aves) {
  aves.forEach(ave => {
    console.log(ave.volar()); // ✅ Seguro, SIEMPRE funciona
  });
}

function hacerNadarAves(aves) {
  aves.forEach(ave => {
    console.log(ave.nadar()); // ✅ Seguro, SIEMPRE funciona
  });
}

const avesVoladoras = [new Aguila(), new Gorrion()];
const avesNadadoras = [new Pinguino()];

hacerVolarAves(avesVoladoras); // ✅ Sin errores
hacerNadarAves(avesNadadoras); // ✅ Sin errores`;

const diffItems = [
  {
    icon: "⚡",
    bad: "Pinguino hereda volar() y lanza un Error inesperado en runtime",
    good: "Pingüino hereda de AveNadadora — nunca promete volar()",
  },
  {
    icon: "🔒",
    bad: "El código cliente no puede confiar en que ave.volar() funcionará",
    good: "hacerVolarAves() garantiza que SIEMPRE funciona para cualquier AveVoladora",
  },
  {
    icon: "🧩",
    bad: "Agregar más aves raras (Emu, Avestruz) sigue rompiendo el sistema",
    good: "Agregar Emu o Avestruz es trivial — extiendes la clase correcta",
  },
  {
    icon: "🧪",
    bad: "Tests fallan o requieren mocks especiales para tipos inválidos",
    good: "Tests predecibles — cada subtipo se comporta como su padre promete",
  },
];

function CodeBlock({ code, label, variant }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div
      style={{
        background: variant === "bad" ? "#1a0a0a" : "#0a1a0e",
        border: `1px solid ${variant === "bad" ? "#5c1f1f" : "#1f5c2e"}`,
        borderRadius: 12,
        overflow: "hidden",
        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
        fontSize: 12.5,
        flex: 1,
        minWidth: 0,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "10px 16px",
          background: variant === "bad" ? "#2d0f0f" : "#0f2d17",
          borderBottom: `1px solid ${variant === "bad" ? "#5c1f1f" : "#1f5c2e"}`,
        }}
      >
        <span
          style={{
            color: variant === "bad" ? "#ff6b6b" : "#69e09a",
            fontWeight: 700,
            fontSize: 13,
            letterSpacing: 1,
          }}
        >
          {label}
        </span>
        <button
          onClick={handleCopy}
          style={{
            background: "transparent",
            border: `1px solid ${variant === "bad" ? "#5c1f1f" : "#1f5c2e"}`,
            color: variant === "bad" ? "#ff6b6b" : "#69e09a",
            borderRadius: 6,
            padding: "3px 10px",
            fontSize: 11,
            cursor: "pointer",
            transition: "all 0.2s",
          }}
        >
          {copied ? "✓ Copiado" : "Copiar"}
        </button>
      </div>
      <pre
        style={{
          margin: 0,
          padding: "16px",
          color: "#e2e8f0",
          overflowX: "auto",
          lineHeight: 1.7,
          flex: 1,
          whiteSpace: "pre",
        }}
      >
        {code.split("\n").map((line, i) => {
          const isComment = line.trim().startsWith("//");
          const isError = line.includes("❌") || line.includes("💥");
          const isOk = line.includes("✅");
          return (
            <span
              key={i}
              style={{
                display: "block",
                color: isError
                  ? "#ff6b6b"
                  : isOk
                  ? "#69e09a"
                  : isComment
                  ? "#8892a4"
                  : "#e2e8f0",
              }}
            >
              {line}
            </span>
          );
        })}
      </pre>
    </div>
  );
}

function SimulatorPanel() {
  const [log, setLog] = useState([]);
  const [mode, setMode] = useState(null);

  const runBad = () => {
    setMode("bad");
    const entries = [
      { text: "▶ Ejecutando hacerVolarAves([Aguila, Pinguino])...", type: "info" },
      { text: "🦅 Águila planeando a 3000m", type: "ok" },
      { text: "💥 Error: ¡Los pingüinos no vuelan!", type: "error" },
      { text: "✗ Programa terminado inesperadamente.", type: "error" },
    ];
    setLog([]);
    entries.forEach((e, i) =>
      setTimeout(() => setLog((prev) => [...prev, e]), i * 500)
    );
  };

  const runGood = () => {
    setMode("good");
    const entries = [
      { text: "▶ Ejecutando hacerVolarAves([Aguila, Gorrion])...", type: "info" },
      { text: "🦅 Águila planeando a 3000m", type: "ok" },
      { text: "🐦 Gorrión revoloteando", type: "ok" },
      { text: "▶ Ejecutando hacerNadarAves([Pinguino])...", type: "info" },
      { text: "🐧 Pingüino a 40km/h", type: "ok" },
      { text: "✓ Todas las funciones ejecutadas sin errores.", type: "ok" },
    ];
    setLog([]);
    entries.forEach((e, i) =>
      setTimeout(() => setLog((prev) => [...prev, e]), i * 500)
    );
  };

  return (
    <div
      style={{
        background: "#0d0d14",
        border: "1px solid #2a2a3d",
        borderRadius: 12,
        overflow: "hidden",
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 13,
      }}
    >
      <div
        style={{
          padding: "10px 16px",
          background: "#16162a",
          borderBottom: "1px solid #2a2a3d",
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <span style={{ color: "#a0aec0", fontWeight: 600, fontSize: 12, letterSpacing: 1 }}>
          🖥 SIMULADOR DE CONSOLA
        </span>
        <div style={{ display: "flex", gap: 6, marginLeft: "auto" }}>
          <button
            onClick={runBad}
            style={{
              background: "#3d1515",
              border: "1px solid #7b2020",
              color: "#ff6b6b",
              borderRadius: 6,
              padding: "5px 14px",
              fontSize: 12,
              cursor: "pointer",
              fontFamily: "inherit",
              fontWeight: 600,
            }}
          >
            ❌ Ejecutar SIN LSP
          </button>
          <button
            onClick={runGood}
            style={{
              background: "#0f3320",
              border: "1px solid #1a6b3a",
              color: "#69e09a",
              borderRadius: 6,
              padding: "5px 14px",
              fontSize: 12,
              cursor: "pointer",
              fontFamily: "inherit",
              fontWeight: 600,
            }}
          >
            ✅ Ejecutar CON LSP
          </button>
        </div>
      </div>
      <div style={{ padding: 16, minHeight: 120 }}>
        {log.length === 0 && (
          <span style={{ color: "#4a5568" }}>
            {">"} Presiona un botón para simular la ejecución...
          </span>
        )}
        {log.map((entry, i) => (
          <div
            key={i}
            style={{
              color:
                entry.type === "error"
                  ? "#ff6b6b"
                  : entry.type === "ok"
                  ? "#69e09a"
                  : "#93c5fd",
              marginBottom: 4,
              animation: "fadeIn 0.3s ease",
            }}
          >
            {"> "}{entry.text}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function LSPExplainer() {
  const [tab, setTab] = useState("intro");

  const tabs = [
    { id: "intro", label: "¿Qué es LSP?" },
    { id: "code", label: "Código" },
    { id: "sim", label: "Simulador" },
    { id: "diff", label: "Diferencias" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#09090f",
        color: "#e2e8f0",
        fontFamily: "'Sora', 'Segoe UI', sans-serif",
        padding: "32px 24px",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap');
        * { box-sizing: border-box; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #0d0d14; }
        ::-webkit-scrollbar-thumb { background: #2a2a3d; border-radius: 3px; }
      `}</style>

      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div
            style={{
              display: "inline-block",
              background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
              borderRadius: 8,
              padding: "4px 14px",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 2,
              marginBottom: 16,
              color: "#fff",
            }}
          >
            PRINCIPIOS SOLID
          </div>
          <h1
            style={{
              fontSize: "clamp(28px, 5vw, 48px)",
              fontWeight: 800,
              margin: "0 0 12px",
              background: "linear-gradient(135deg, #e2e8f0 0%, #94a3b8 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              lineHeight: 1.15,
            }}
          >
            Liskov Substitution Principle
          </h1>
          <p style={{ color: "#64748b", fontSize: 16, margin: 0 }}>
            "Si <em style={{ color: "#a78bfa" }}>S</em> es un subtipo de{" "}
            <em style={{ color: "#a78bfa" }}>T</em>, entonces objetos de tipo{" "}
            <em style={{ color: "#a78bfa" }}>T</em> pueden ser reemplazados por objetos de tipo{" "}
            <em style={{ color: "#a78bfa" }}>S</em> sin alterar el comportamiento del programa."
          </p>
          <p style={{ color: "#475569", fontSize: 13, marginTop: 6 }}>— Barbara Liskov, 1987</p>
        </div>

        {/* Tabs */}
        <div
          style={{
            display: "flex",
            gap: 4,
            marginBottom: 28,
            background: "#13131f",
            borderRadius: 10,
            padding: 4,
            border: "1px solid #1e1e30",
          }}
        >
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                flex: 1,
                padding: "10px 8px",
                border: "none",
                borderRadius: 7,
                cursor: "pointer",
                fontFamily: "inherit",
                fontWeight: 600,
                fontSize: 13,
                transition: "all 0.2s",
                background: tab === t.id ? "#6366f1" : "transparent",
                color: tab === t.id ? "#fff" : "#64748b",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab: Intro */}
        {tab === "intro" && (
          <div style={{ animation: "fadeIn 0.4s ease" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
                marginBottom: 20,
              }}
            >
              {[
                {
                  title: "🎯 El problema",
                  color: "#ff6b6b",
                  bg: "#1a0808",
                  border: "#5c1f1f",
                  text:
                    "Cuando una subclase hereda de una clase base pero NO puede cumplir su contrato, cualquier código que use la clase base se rompe al recibir la subclase. Esto viola la confianza en la herencia.",
                },
                {
                  title: "✅ La solución",
                  color: "#69e09a",
                  bg: "#081a0e",
                  border: "#1f5c2e",
                  text:
                    "Una subclase debe poder sustituir a su clase base sin que el programa falle ni se comporte de manera inesperada. Si no puede cumplirlo, la jerarquía de herencia está mal diseñada.",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  style={{
                    background: card.bg,
                    border: `1px solid ${card.border}`,
                    borderRadius: 12,
                    padding: 20,
                  }}
                >
                  <div
                    style={{ color: card.color, fontWeight: 700, fontSize: 15, marginBottom: 10 }}
                  >
                    {card.title}
                  </div>
                  <p style={{ color: "#94a3b8", margin: 0, lineHeight: 1.7, fontSize: 14 }}>
                    {card.text}
                  </p>
                </div>
              ))}
            </div>

            <div
              style={{
                background: "#111124",
                border: "1px solid #2a2a4a",
                borderRadius: 12,
                padding: 24,
              }}
            >
              <div style={{ color: "#a78bfa", fontWeight: 700, fontSize: 15, marginBottom: 16 }}>
                🐦 El ejemplo clásico: Las Aves
              </div>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                {[
                  { emoji: "🦅", name: "Águila", can: ["Volar", "Comer"], cannot: [] },
                  { emoji: "🐦", name: "Gorrión", can: ["Volar", "Comer"], cannot: [] },
                  { emoji: "🐧", name: "Pingüino", can: ["Nadar", "Comer"], cannot: ["Volar ❌"] },
                ].map((bird) => (
                  <div
                    key={bird.name}
                    style={{
                      background: "#0d0d1a",
                      border: "1px solid #2a2a3d",
                      borderRadius: 10,
                      padding: 16,
                      flex: 1,
                      minWidth: 140,
                    }}
                  >
                    <div style={{ fontSize: 32, marginBottom: 8 }}>{bird.emoji}</div>
                    <div style={{ fontWeight: 700, color: "#e2e8f0", marginBottom: 10 }}>
                      {bird.name}
                    </div>
                    {bird.can.map((a) => (
                      <div key={a} style={{ color: "#69e09a", fontSize: 13, marginBottom: 3 }}>
                        ✓ {a}
                      </div>
                    ))}
                    {bird.cannot.map((a) => (
                      <div key={a} style={{ color: "#ff6b6b", fontSize: 13, marginBottom: 3 }}>
                        ✗ {a}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <p
                style={{
                  color: "#64748b",
                  fontSize: 13,
                  marginTop: 16,
                  marginBottom: 0,
                  lineHeight: 1.7,
                }}
              >
                Si <code style={{ color: "#a78bfa" }}>Pinguino extends Ave</code> y{" "}
                <code style={{ color: "#a78bfa" }}>Ave</code> tiene{" "}
                <code style={{ color: "#a78bfa" }}>volar()</code>, el pingüino{" "}
                <strong style={{ color: "#ff6b6b" }}>viola LSP</strong> porque no puede cumplir ese
                contrato. La solución es refactorizar la jerarquía.
              </p>
            </div>
          </div>
        )}

        {/* Tab: Code */}
        {tab === "code" && (
          <div style={{ animation: "fadeIn 0.4s ease" }}>
            <div style={{ display: "flex", gap: 16, flexDirection: "column" }}>
              <CodeBlock code={codeWithoutLSP} label="❌ SIN LSP — Diseño roto" variant="bad" />
              <CodeBlock code={codeWithLSP} label="✅ CON LSP — Diseño correcto" variant="good" />
            </div>
          </div>
        )}

        {/* Tab: Simulator */}
        {tab === "sim" && (
          <div style={{ animation: "fadeIn 0.4s ease" }}>
            <div
              style={{
                background: "#111124",
                border: "1px solid #2a2a4a",
                borderRadius: 12,
                padding: 20,
                marginBottom: 20,
              }}
            >
              <p style={{ color: "#94a3b8", margin: 0, fontSize: 14, lineHeight: 1.7 }}>
                Simula la ejecución de ambos enfoques y observa la diferencia en los resultados.
                El código <span style={{ color: "#ff6b6b", fontWeight: 600 }}>SIN LSP</span> rompe
                cuando el Pingüino intenta volar. El código{" "}
                <span style={{ color: "#69e09a", fontWeight: 600 }}>CON LSP</span> ejecuta sin
                errores.
              </p>
            </div>
            <SimulatorPanel />
          </div>
        )}

        {/* Tab: Differences */}
        {tab === "diff" && (
          <div style={{ animation: "fadeIn 0.4s ease" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
              {diffItems.map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "40px 1fr 1fr",
                    gap: 12,
                    background: "#111124",
                    border: "1px solid #1e1e30",
                    borderRadius: 10,
                    overflow: "hidden",
                    alignItems: "stretch",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 20,
                      background: "#16162a",
                    }}
                  >
                    {item.icon}
                  </div>
                  <div style={{ padding: "14px 4px 14px 0", borderRight: "1px solid #1e1e30" }}>
                    <div style={{ color: "#ff6b6b", fontSize: 11, fontWeight: 700, marginBottom: 6 }}>
                      ❌ SIN LSP
                    </div>
                    <p style={{ color: "#94a3b8", margin: 0, fontSize: 13, lineHeight: 1.6 }}>
                      {item.bad}
                    </p>
                  </div>
                  <div style={{ padding: "14px 16px 14px 12px" }}>
                    <div style={{ color: "#69e09a", fontSize: 11, fontWeight: 700, marginBottom: 6 }}>
                      ✅ CON LSP
                    </div>
                    <p style={{ color: "#94a3b8", margin: 0, fontSize: 13, lineHeight: 1.6 }}>
                      {item.good}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                background: "linear-gradient(135deg, #1a1a3a 0%, #0f1a2e 100%)",
                border: "1px solid #2a3a5c",
                borderRadius: 12,
                padding: 20,
              }}
            >
              <div style={{ color: "#93c5fd", fontWeight: 700, fontSize: 14, marginBottom: 12 }}>
                📐 Regla de Oro para aplicar LSP
              </div>
              {[
                "Pregúntate: ¿Puede esta subclase cumplir TODOS los contratos de la clase base?",
                "Si la subclase lanza excepciones inesperadas o ignora métodos heredados, hay una violación.",
                "Prefiere composición sobre herencia cuando la sustitución no es posible.",
                "Diseña jerarquías pequeñas y específicas en lugar de clases base demasiado genéricas.",
              ].map((tip, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: 10,
                    marginBottom: 10,
                    alignItems: "flex-start",
                  }}
                >
                  <span
                    style={{
                      background: "#1e3a6e",
                      color: "#93c5fd",
                      borderRadius: 4,
                      padding: "1px 7px",
                      fontSize: 11,
                      fontWeight: 700,
                      flexShrink: 0,
                      marginTop: 1,
                    }}
                  >
                    {i + 1}
                  </span>
                  <span style={{ color: "#94a3b8", fontSize: 13, lineHeight: 1.6 }}>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}