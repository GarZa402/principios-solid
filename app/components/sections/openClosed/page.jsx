'use client'
import { useState } from "react";

const codeWithoutOCP = `// ❌ SIN Principio Open/Closed

class CalculadoraDescuentos {
  calcular(precio, tipoCliente) {
    // ❌ Cada vez que hay un nuevo tipo de cliente
    // HAY QUE MODIFICAR esta clase existente
    if (tipoCliente === "regular") {
      return precio;
    } else if (tipoCliente === "vip") {
      return precio * 0.80; // 20% descuento
    } else if (tipoCliente === "empleado") {
      return precio * 0.60; // 40% descuento
    } else if (tipoCliente === "estudiante") {
      // ❌ Agregado después → modificamos código existente
      return precio * 0.85; // 15% descuento
    } else if (tipoCliente === "black_friday") {
      // ❌ Otra modificación → riesgo de romper lo anterior
      return precio * 0.50; // 50% descuento
    }
    // ❌ ¿Y si mañana agregan "influencer" o "socio"?
    // Volvemos a tocar esta clase... y así infinitamente
    return precio;
  }
}

// Uso
const calc = new CalculadoraDescuentos();
console.log(calc.calcular(100, "vip"));        // 80
console.log(calc.calcular(100, "estudiante")); // 85
console.log(calc.calcular(100, "influencer")); // ❌ 100 (sin descuento, olvidamos el caso)`;

const codeWithOCP = `// ✅ CON Principio Open/Closed
// Abierto para EXTENSIÓN, cerrado para MODIFICACIÓN

// Clase base: define el CONTRATO, nunca se modifica
class EstrategiaDescuento {
  calcular(precio) {
    // Cada estrategia implementa su propia lógica
    throw new Error("Implementa calcular()");
  }
}

// ✅ Extendemos con nuevas clases, sin tocar las existentes
class ClienteRegular extends EstrategiaDescuento {
  calcular(precio) { return precio; }
}

class ClienteVIP extends EstrategiaDescuento {
  calcular(precio) { return precio * 0.80; } // -20%
}

class Empleado extends EstrategiaDescuento {
  calcular(precio) { return precio * 0.60; } // -40%
}

class Estudiante extends EstrategiaDescuento {
  // ✅ Nueva estrategia: CERO modificaciones al código anterior
  calcular(precio) { return precio * 0.85; } // -15%
}

class BlackFriday extends EstrategiaDescuento {
  // ✅ Otra nueva: sigue sin tocar nada existente
  calcular(precio) { return precio * 0.50; } // -50%
}

// El contexto usa cualquier estrategia sin cambiar su código
class CalculadoraDescuentos {
  calcular(precio, estrategia) {
    // ✅ Este método NUNCA se modifica, sin importar
    // cuántas estrategias nuevas agreguemos
    return estrategia.calcular(precio);
  }
}

// Uso
const calc = new CalculadoraDescuentos();
console.log(calc.calcular(100, new ClienteVIP()));    // ✅ 80
console.log(calc.calcular(100, new Estudiante()));    // ✅ 85
console.log(calc.calcular(100, new BlackFriday()));   // ✅ 50`;

const diffItems = [
  {
    icon: "🔧",
    bad: "Agregar un nuevo tipo de cliente obliga a modificar la clase existente, arriesgando romper casos anteriores",
    good: "Agregar un nuevo tipo = crear una nueva clase. El código existente nunca se toca",
  },
  {
    icon: "🧪",
    bad: "Un bug en 'black_friday' puede afectar accidentalmente la lógica de 'vip' o 'regular'",
    good: "Cada estrategia es independiente. Un cambio en BlackFriday no afecta a ClienteVIP",
  },
  {
    icon: "📦",
    bad: "La clase crece sin control con cada nuevo if/else. Con 10 tipos, el método es ilegible",
    good: "Cada clase es pequeña, enfocada y fácil de leer. El sistema escala sin degradarse",
  },
  {
    icon: "🔀",
    bad: "Las estrategias no se pueden combinar fácilmente (ej: VIP + Black Friday)",
    good: "Las estrategias se pueden componer o decorar para casos complejos sin modificar nada",
  },
];

const strategies = [
  { id: "regular", label: "Regular", emoji: "👤", discount: 0, className: "ClienteRegular" },
  { id: "vip", label: "VIP", emoji: "⭐", discount: 20, className: "ClienteVIP" },
  { id: "empleado", label: "Empleado", emoji: "🏢", discount: 40, className: "Empleado" },
  { id: "estudiante", label: "Estudiante", emoji: "🎓", discount: 15, className: "Estudiante" },
  { id: "blackfriday", label: "Black Friday", emoji: "🖤", discount: 50, className: "BlackFriday" },
];

function CodeBlock({ code, label, variant }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div style={{
      background: variant === "bad" ? "#1a0a0a" : "#0a1a0e",
      border: `1px solid ${variant === "bad" ? "#5c1f1f" : "#1f5c2e"}`,
      borderRadius: 12, overflow: "hidden",
      fontFamily: "'JetBrains Mono','Fira Code',monospace",
      fontSize: 12.5, flex: 1, minWidth: 0, display: "flex", flexDirection: "column",
    }}>
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "10px 16px",
        background: variant === "bad" ? "#2d0f0f" : "#0f2d17",
        borderBottom: `1px solid ${variant === "bad" ? "#5c1f1f" : "#1f5c2e"}`,
      }}>
        <span style={{ color: variant === "bad" ? "#ff6b6b" : "#69e09a", fontWeight: 700, fontSize: 13, letterSpacing: 1 }}>
          {label}
        </span>
        <button onClick={handleCopy} style={{
          background: "transparent",
          border: `1px solid ${variant === "bad" ? "#5c1f1f" : "#1f5c2e"}`,
          color: variant === "bad" ? "#ff6b6b" : "#69e09a",
          borderRadius: 6, padding: "3px 10px", fontSize: 11, cursor: "pointer",
        }}>
          {copied ? "✓ Copiado" : "Copiar"}
        </button>
      </div>
      <pre style={{ margin: 0, padding: "16px", color: "#e2e8f0", overflowX: "auto", lineHeight: 1.7, flex: 1, whiteSpace: "pre" }}>
        {code.split("\n").map((line, i) => {
          const isComment = line.trim().startsWith("//");
          const isError = line.includes("❌") || line.includes("💥");
          const isOk = line.includes("✅");
          return (
            <span key={i} style={{ display: "block", color: isError ? "#ff6b6b" : isOk ? "#69e09a" : isComment ? "#8892a4" : "#e2e8f0" }}>
              {line}
            </span>
          );
        })}
      </pre>
    </div>
  );
}

function SimulatorPanel() {
  const [price, setPrice] = useState(100);
  const [mode, setMode] = useState("good");
  const [log, setLog] = useState([]);
  const [adding, setAdding] = useState(false);

  const runCalculation = (strat) => {
    const final = strat.discount === 0 ? price : +(price * (1 - strat.discount / 100)).toFixed(2);
    const savings = +(price - final).toFixed(2);
    const entry = { strat, final, savings, mode };
    setLog(prev => [entry, ...prev].slice(0, 8));
  };

  const simulateAddNew = () => {
    setAdding(true);
    const lines = mode === "bad"
      ? [
          { text: '// Abriendo CalculadoraDescuentos.js...', type: "info" },
          { text: '// Buscando el método calcular()...', type: "info" },
          { text: '  } else if (tipoCliente === "influencer") {', type: "warn" },
          { text: '    return precio * 0.70; // ❌ Modificando código existente', type: "error" },
          { text: '  }', type: "warn" },
          { text: '// ⚠️  Clase modificada. Tests podrían verse afectados.', type: "error" },
        ]
      : [
          { text: '// Creando nuevo archivo: ClienteInfluencer.js', type: "info" },
          { text: 'class ClienteInfluencer extends EstrategiaDescuento {', type: "ok" },
          { text: '  calcular(precio) { return precio * 0.70; }', type: "ok" },
          { text: '}', type: "ok" },
          { text: '// ✅ Listo. Ningún archivo existente fue modificado.', type: "ok" },
        ];
    setLog([]);
    lines.forEach((l, i) => setTimeout(() => setLog(prev => [...prev, l]), i * 400));
    setTimeout(() => setAdding(false), lines.length * 400 + 200);
  };

  const isLogStrings = log.length > 0 && typeof log[0] === "object" && "text" in log[0];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#111124", border: "1px solid #2a2a3d", borderRadius: 10, padding: "8px 14px" }}>
          <span style={{ color: "#64748b", fontSize: 13 }}>Precio base:</span>
          <span style={{ color: "#a78bfa", fontWeight: 700, fontSize: 16, minWidth: 28 }}>${price}</span>
          <input type="range" min={50} max={500} step={10} value={price}
            onChange={e => setPrice(Number(e.target.value))}
            style={{ width: 100, accentColor: "#6366f1" }} />
        </div>
        <div style={{ display: "flex", gap: 4, background: "#111124", border: "1px solid #2a2a3d", borderRadius: 10, padding: 4 }}>
          {["bad", "good"].map(m => (
            <button key={m} onClick={() => { setMode(m); setLog([]); }} style={{
              padding: "6px 14px", border: "none", borderRadius: 7, cursor: "pointer",
              fontFamily: "inherit", fontWeight: 600, fontSize: 12, transition: "all 0.2s",
              background: mode === m ? (m === "bad" ? "#7b2020" : "#1a6b3a") : "transparent",
              color: mode === m ? (m === "bad" ? "#ff6b6b" : "#69e09a") : "#64748b",
            }}>{m === "bad" ? "❌ Sin OCP" : "✅ Con OCP"}</button>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {strategies.map(s => (
          <button key={s.id} onClick={() => runCalculation(s)} style={{
            background: "#111124", border: "1px solid #2a2a3d",
            color: "#e2e8f0", borderRadius: 8, padding: "8px 14px",
            cursor: "pointer", fontFamily: "inherit", fontSize: 13, fontWeight: 600,
            display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
            transition: "all 0.2s",
          }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "#6366f1"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "#2a2a3d"}
          >
            <span style={{ fontSize: 20 }}>{s.emoji}</span>
            <span style={{ fontSize: 11, color: "#64748b" }}>{s.label}</span>
            <span style={{ fontSize: 11, color: s.discount > 0 ? "#69e09a" : "#64748b" }}>
              {s.discount > 0 ? `-${s.discount}%` : "sin desc."}
            </span>
          </button>
        ))}
      </div>

      <div style={{ background: "#0d0d14", border: "1px solid #1e1e30", borderRadius: 10, overflow: "hidden" }}>
        <div style={{ padding: "8px 14px", background: "#13131f", borderBottom: "1px solid #1e1e30", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ color: "#4a5568", fontSize: 11, fontFamily: "monospace", letterSpacing: 1 }}>🖥 CONSOLA</span>
          <button onClick={simulateAddNew} disabled={adding} style={{
            background: mode === "bad" ? "#3d1515" : "#0f3320",
            border: `1px solid ${mode === "bad" ? "#7b2020" : "#1a6b3a"}`,
            color: mode === "bad" ? "#ff6b6b" : "#69e09a",
            borderRadius: 6, padding: "4px 12px", fontSize: 11, cursor: "pointer",
            fontFamily: "monospace", fontWeight: 600, opacity: adding ? 0.6 : 1,
          }}>
            {adding ? "⏳ Ejecutando..." : "➕ Simular: agregar nuevo tipo"}
          </button>
        </div>
        <div style={{ padding: 14, minHeight: 110, fontFamily: "monospace", fontSize: 13 }}>
          {log.length === 0 && (
            <span style={{ color: "#4a5568" }}>&gt; Selecciona un tipo de cliente para calcular...</span>
          )}
          {isLogStrings
            ? log.map((entry, i) => (
                <div key={i} style={{
                  color: entry.type === "error" ? "#ff6b6b" : entry.type === "ok" ? "#69e09a" : entry.type === "warn" ? "#fbbf24" : "#93c5fd",
                  marginBottom: 4, animation: "fadeIn 0.3s ease",
                }}>
                  &gt; {entry.text}
                </div>
              ))
            : log.map((entry, i) => (
                <div key={i} style={{
                  display: "flex", gap: 12, padding: "6px 0",
                  borderBottom: i < log.length - 1 ? "1px solid #1e1e30" : "none",
                  animation: "fadeIn 0.3s ease",
                }}>
                  <span style={{ color: "#64748b", fontSize: 12 }}>{entry.strat.emoji} {entry.strat.label}</span>
                  <span style={{ color: "#e2e8f0" }}>${price} →</span>
                  <span style={{ color: "#a78bfa", fontWeight: 700 }}>${entry.final}</span>
                  {entry.savings > 0 && <span style={{ color: "#69e09a", fontSize: 12 }}>(-${entry.savings} ahorrado)</span>}
                  <span style={{ marginLeft: "auto", fontSize: 11, color: mode === "bad" ? "#ff6b6b" : "#69e09a" }}>
                    {mode === "bad" ? "via if/else" : `via ${entry.strat.className}`}
                  </span>
                </div>
              ))
          }
        </div>
      </div>
    </div>
  );
}

function DiagramPanel() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Bad diagram */}
        <div style={{ background: "#1a0808", border: "1px solid #5c1f1f", borderRadius: 12, padding: 20 }}>
          <div style={{ color: "#ff6b6b", fontWeight: 700, fontSize: 13, marginBottom: 14, letterSpacing: 1 }}>❌ SIN OCP</div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>
            <div style={{ background: "#3d1515", border: "2px solid #ff6b6b", borderRadius: 8, padding: "8px 20px", color: "#ff6b6b", fontWeight: 700, fontSize: 13, fontFamily: "monospace" }}>
              CalculadoraDescuentos
            </div>
            <div style={{ color: "#5c1f1f", fontSize: 20, lineHeight: 1 }}>▼</div>
            <div style={{ background: "#2d0f0f", border: "1px solid #5c1f1f", borderRadius: 8, padding: 12, width: "100%", fontFamily: "monospace", fontSize: 11 }}>
              {["if regular → precio", "else if vip → ×0.80", "else if empleado → ×0.60", "else if estudiante → ×0.85", "else if blackfriday → ×0.50", "else if ??? → ×???  ❌"].map((line, i) => (
                <div key={i} style={{ color: i === 5 ? "#ff6b6b" : "#8892a4", padding: "2px 0", borderTop: i > 0 ? "1px solid #3d1515" : "none" }}>{line}</div>
              ))}
            </div>
            <div style={{ marginTop: 10, color: "#ff6b6b", fontSize: 11, textAlign: "center" }}>
              ⚠️ Cada adición modifica este bloque
            </div>
          </div>
        </div>

        {/* Good diagram */}
        <div style={{ background: "#081a0e", border: "1px solid #1f5c2e", borderRadius: 12, padding: 20 }}>
          <div style={{ color: "#69e09a", fontWeight: 700, fontSize: 13, marginBottom: 14, letterSpacing: 1 }}>✅ CON OCP</div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ background: "#0f3320", border: "2px solid #69e09a", borderRadius: 8, padding: "8px 20px", color: "#69e09a", fontWeight: 700, fontSize: 13, fontFamily: "monospace", marginBottom: 8 }}>
              EstrategiaDescuento
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center" }}>
              {["Regular", "VIP", "Empleado", "Estudiante", "BlackFriday", "??? ✨"].map((name, i) => (
                <div key={i} style={{
                  background: i === 5 ? "#0a2a14" : "#0d1f13",
                  border: `1px solid ${i === 5 ? "#22c55e" : "#1f5c2e"}`,
                  borderRadius: 6, padding: "5px 10px",
                  color: i === 5 ? "#22c55e" : "#69e09a",
                  fontSize: 11, fontFamily: "monospace", fontWeight: 600,
                  borderStyle: i === 5 ? "dashed" : "solid",
                }}>
                  {name}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 10, color: "#69e09a", fontSize: 11, textAlign: "center" }}>
              ✅ Nuevas clases sin tocar las existentes
            </div>
          </div>
        </div>
      </div>

      <div style={{ background: "#111124", border: "1px solid #2a2a4a", borderRadius: 12, padding: 20 }}>
        <div style={{ color: "#a78bfa", fontWeight: 700, fontSize: 14, marginBottom: 16 }}>🎭 Patrón Strategy — la clave del OCP</div>
        <p style={{ color: "#64748b", fontSize: 13, lineHeight: 1.7, margin: "0 0 12px" }}>
          El Principio Open/Closed se implementa comúnmente mediante el{" "}
          <strong style={{ color: "#a78bfa" }}>Patrón Strategy</strong>: defines una interfaz
          abstracta (el contrato) y cada variación del comportamiento es una clase separada que
          la implementa. El contexto (CalculadoraDescuentos) trabaja con la abstracción, no con
          las implementaciones concretas.
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {["Strategy", "Template Method", "Decorator", "Plugin System"].map((p) => (
            <span key={p} style={{
              background: "#1a1a3a", border: "1px solid #2a2a4a",
              color: "#93c5fd", borderRadius: 6, padding: "4px 12px", fontSize: 12, fontWeight: 600,
            }}>{p}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function OCPExplainer() {
  const [tab, setTab] = useState("intro");

  const tabs = [
    { id: "intro", label: "¿Qué es OCP?" },
    { id: "code", label: "Código" },
    { id: "sim", label: "Simulador" },
    { id: "diagram", label: "Diagrama" },
    { id: "diff", label: "Diferencias" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#09090f", color: "#e2e8f0", fontFamily: "'Sora','Segoe UI',sans-serif", padding: "32px 24px" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap');
        * { box-sizing: border-box; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #0d0d14; }
        ::-webkit-scrollbar-thumb { background: #2a2a3d; border-radius: 3px; }
      `}</style>

      <div style={{ maxWidth: 980, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{
            display: "inline-block",
            background: "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)",
            borderRadius: 8, padding: "4px 14px", fontSize: 11, fontWeight: 700,
            letterSpacing: 2, marginBottom: 16, color: "#fff",
          }}>PRINCIPIOS SOLID</div>
          <h1 style={{
            fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 800, margin: "0 0 12px",
            background: "linear-gradient(135deg, #fbbf24 0%, #f87171 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", lineHeight: 1.15,
          }}>Open / Closed Principle</h1>
          <p style={{ color: "#64748b", fontSize: 16, margin: 0 }}>
            "Las entidades de software deben estar{" "}
            <em style={{ color: "#fbbf24" }}>abiertas para extensión</em>{" "}
            pero{" "}
            <em style={{ color: "#f87171" }}>cerradas para modificación</em>."
          </p>
          <p style={{ color: "#475569", fontSize: 13, marginTop: 6 }}>— Bertrand Meyer, 1988</p>
        </div>

        {/* Tabs */}
        <div style={{
          display: "flex", gap: 4, marginBottom: 28,
          background: "#13131f", borderRadius: 10, padding: 4, border: "1px solid #1e1e30",
        }}>
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              flex: 1, padding: "10px 6px", border: "none", borderRadius: 7,
              cursor: "pointer", fontFamily: "inherit", fontWeight: 600, fontSize: 12,
              transition: "all 0.2s",
              background: tab === t.id ? "linear-gradient(135deg, #b45309, #dc2626)" : "transparent",
              color: tab === t.id ? "#fff" : "#64748b",
            }}>{t.label}</button>
          ))}
        </div>

        {/* Tab: Intro */}
        {tab === "intro" && (
          <div style={{ animation: "fadeIn 0.4s ease" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
              {[
                {
                  title: "🔧 El problema",
                  color: "#ff6b6b", bg: "#1a0808", border: "#5c1f1f",
                  text: "Cada vez que añades una nueva funcionalidad, tienes que modificar código que ya funciona. Esto es peligroso: puedes introducir bugs en lógica existente probada y aprobada.",
                },
                {
                  title: "✅ La solución",
                  color: "#69e09a", bg: "#081a0e", border: "#1f5c2e",
                  text: "El código nuevo debe ser añadido mediante extensión (nuevas clases, módulos, funciones) y nunca tocando el código que ya existe y funciona correctamente.",
                },
              ].map((card) => (
                <div key={card.title} style={{ background: card.bg, border: `1px solid ${card.border}`, borderRadius: 12, padding: 20 }}>
                  <div style={{ color: card.color, fontWeight: 700, fontSize: 15, marginBottom: 10 }}>{card.title}</div>
                  <p style={{ color: "#94a3b8", margin: 0, lineHeight: 1.7, fontSize: 14 }}>{card.text}</p>
                </div>
              ))}
            </div>

            <div style={{ background: "#111124", border: "1px solid #2a2a4a", borderRadius: 12, padding: 24, marginBottom: 16 }}>
              <div style={{ color: "#fbbf24", fontWeight: 700, fontSize: 15, marginBottom: 16 }}>
                💰 Ejemplo práctico: Calculadora de Descuentos
              </div>
              <p style={{ color: "#94a3b8", margin: "0 0 16px", fontSize: 14, lineHeight: 1.7 }}>
                Imagina una tienda online con diferentes tipos de clientes. Sin OCP, cada nuevo tipo
                de cliente requiere abrir y modificar el método <code style={{ color: "#fbbf24" }}>calcular()</code>.
                Con OCP, simplemente creas una nueva clase y el sistema la acepta sin tocar nada.
              </p>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                {strategies.map(s => (
                  <div key={s.id} style={{
                    background: "#0d0d1a", border: "1px solid #2a2a3d",
                    borderRadius: 10, padding: "12px 16px", textAlign: "center", minWidth: 100,
                  }}>
                    <div style={{ fontSize: 28, marginBottom: 4 }}>{s.emoji}</div>
                    <div style={{ fontWeight: 700, color: "#e2e8f0", fontSize: 13 }}>{s.label}</div>
                    <div style={{ color: s.discount > 0 ? "#69e09a" : "#64748b", fontSize: 12, marginTop: 2 }}>
                      {s.discount > 0 ? `-${s.discount}%` : "Precio normal"}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background: "#1a1208", border: "1px solid #5c3d0a", borderRadius: 12, padding: 20 }}>
              <div style={{ color: "#fbbf24", fontWeight: 700, fontSize: 14, marginBottom: 10 }}>
                ⚠️ La trampa del if/else infinito
              </div>
              <p style={{ color: "#94a3b8", margin: 0, fontSize: 13, lineHeight: 1.7 }}>
                Sin OCP, tu método crece así: <code style={{ color: "#f87171" }}>if regular → else if vip → else if empleado → else if estudiante → else if black_friday → else if influencer → else if socio → ...</code><br /><br />
                Con 15 tipos, ese método tiene <strong style={{ color: "#f87171" }}>+60 líneas imposibles de mantener</strong>. Con OCP, cada tipo es una clase de ~3 líneas.
              </p>
            </div>
          </div>
        )}

        {/* Tab: Code */}
        {tab === "code" && (
          <div style={{ animation: "fadeIn 0.4s ease", display: "flex", flexDirection: "column", gap: 16 }}>
            <CodeBlock code={codeWithoutOCP} label="❌ SIN OCP — Clase que crece sin control" variant="bad" />
            <CodeBlock code={codeWithOCP} label="✅ CON OCP — Extensible sin modificar" variant="good" />
          </div>
        )}

        {/* Tab: Simulator */}
        {tab === "sim" && (
          <div style={{ animation: "fadeIn 0.4s ease" }}>
            <div style={{ background: "#111124", border: "1px solid #2a2a4a", borderRadius: 12, padding: 16, marginBottom: 20 }}>
              <p style={{ color: "#94a3b8", margin: 0, fontSize: 14, lineHeight: 1.7 }}>
                Selecciona un tipo de cliente para ver el precio con descuento. Luego usa el botón{" "}
                <strong style={{ color: "#fbbf24" }}>"Simular: agregar nuevo tipo"</strong>{" "}
                para ver la diferencia entre modificar código existente (sin OCP) vs. crear una
                nueva clase (con OCP).
              </p>
            </div>
            <SimulatorPanel />
          </div>
        )}

        {/* Tab: Diagram */}
        {tab === "diagram" && (
          <div style={{ animation: "fadeIn 0.4s ease" }}>
            <DiagramPanel />
          </div>
        )}

        {/* Tab: Differences */}
        {tab === "diff" && (
          <div style={{ animation: "fadeIn 0.4s ease" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
              {diffItems.map((item, i) => (
                <div key={i} style={{
                  display: "grid", gridTemplateColumns: "40px 1fr 1fr",
                  gap: 12, background: "#111124", border: "1px solid #1e1e30",
                  borderRadius: 10, overflow: "hidden", alignItems: "stretch",
                }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, background: "#16162a" }}>
                    {item.icon}
                  </div>
                  <div style={{ padding: "14px 4px 14px 0", borderRight: "1px solid #1e1e30" }}>
                    <div style={{ color: "#ff6b6b", fontSize: 11, fontWeight: 700, marginBottom: 6 }}>❌ SIN OCP</div>
                    <p style={{ color: "#94a3b8", margin: 0, fontSize: 13, lineHeight: 1.6 }}>{item.bad}</p>
                  </div>
                  <div style={{ padding: "14px 16px 14px 12px" }}>
                    <div style={{ color: "#69e09a", fontSize: 11, fontWeight: 700, marginBottom: 6 }}>✅ CON OCP</div>
                    <p style={{ color: "#94a3b8", margin: 0, fontSize: 13, lineHeight: 1.6 }}>{item.good}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: "linear-gradient(135deg, #1a1208 0%, #1a0d0d 100%)", border: "1px solid #5c3d0a", borderRadius: 12, padding: 20 }}>
              <div style={{ color: "#fbbf24", fontWeight: 700, fontSize: 14, marginBottom: 12 }}>
                📐 Regla de Oro para aplicar OCP
              </div>
              {[
                'Pregúntate: "¿Tendré que tocar esta clase cuando agregue una nueva funcionalidad?" Si la respuesta es sí, viola OCP.',
                "Usa abstracciones (clases base, interfaces) como punto de extensión. El código cliente depende de la abstracción, no de la implementación concreta.",
                "El Patrón Strategy, Template Method y Decorator son los aliados naturales del OCP.",
                "No lo apliques prematuramente: espera hasta que veas el patrón de cambio repetirse al menos dos veces antes de abstraer.",
              ].map((tip, i) => (
                <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "flex-start" }}>
                  <span style={{
                    background: "#3d2000", color: "#fbbf24",
                    borderRadius: 4, padding: "1px 7px", fontSize: 11, fontWeight: 700,
                    flexShrink: 0, marginTop: 1,
                  }}>{i + 1}</span>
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