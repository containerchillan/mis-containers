import { useState, useEffect, useRef } from "react";

// ── DATOS INICIALES (del Excel importado) ──────────────────────────────────────
const INITIAL_CLIENTES = [
  { id: 1, empresa: "AGROINTEGRA MONTAJE CH", rut: "77.821.706-6", ciudad: "PARRAL", of: 1, bod: 0, c40: 0, ban: 0, mensual: 170000, deuda: 0, ultimoPago: null, estado: "al_dia", contacto: "" },
  { id: 2, empresa: "AGRICOLA MONTAJES", rut: "77.821.706-6", ciudad: "ÑIQUEN", of: 1, bod: 0, c40: 0, ban: 0, mensual: 170000, deuda: 170000, ultimoPago: null, estado: "atrasado", contacto: "Gmo Arroyo" },
  { id: 3, empresa: "AGRICOLA DIGUILLIN", rut: "76.168.459-0", ciudad: "CHILLAN", of: 1, bod: 0, c40: 0, ban: 0, mensual: 180000, deuda: 180000, ultimoPago: null, estado: "atrasado", contacto: "" },
  { id: 4, empresa: "AGRICOLA TOTORAL", rut: "77.246.230-1", ciudad: "SAN NICOLÁS", of: 1, bod: 0, c40: 0, ban: 0, mensual: 200000, deuda: 200000, ultimoPago: null, estado: "critico", contacto: "" },
  { id: 5, empresa: "AGRICOLA FRESNO", rut: "77.470.229-6", ciudad: "ÑIQUEN", of: 2, bod: 2, c40: 0, ban: 0, mensual: 310000, deuda: 310000, ultimoPago: null, estado: "atrasado", contacto: "" },
  { id: 6, empresa: "ANDES SOLAR S.A.", rut: "76.271.321-7", ciudad: "BULNES", of: 6, bod: 3, c40: 0, ban: 0, mensual: 970000, deuda: 970000, ultimoPago: null, estado: "critico", contacto: "Patricio Avila" },
  { id: 7, empresa: "ARQUIMEDA", rut: "76.829.530-1", ciudad: "CHILLAN", of: 2, bod: 0, c40: 0, ban: 0, mensual: 170000, deuda: 510000, ultimoPago: null, estado: "critico", contacto: "" },
  { id: 8, empresa: "BRUNDL - Pte La Marquesa", rut: "99.589.100-K", ciudad: "LA SERENA", of: 8, bod: 0, c40: 0, ban: 2, mensual: 1950000, deuda: 1950000, ultimoPago: null, estado: "atrasado", contacto: "Isidoro" },
  { id: 9, empresa: "BRUNDL - Pichilemu", rut: "99.589.100-K", ciudad: "PICHILEMU", of: 8, bod: 0, c40: 0, ban: 2, mensual: 1970000, deuda: 2955000, ultimoPago: null, estado: "critico", contacto: "" },
  { id: 10, empresa: "B & V CONST Y REMODELAC", rut: "76.844.379-3", ciudad: "CHILLAN", of: 1, bod: 1, c40: 0, ban: 0, mensual: 310000, deuda: 310000, ultimoPago: null, estado: "atrasado", contacto: "don Héctor" },
  { id: 11, empresa: "CALUMAC", rut: "76.903.648-2", ciudad: "CHILLÁN", of: 1, bod: 0, c40: 0, ban: 0, mensual: 220000, deuda: 220000, ultimoPago: null, estado: "atrasado", contacto: "Yanina" },
  { id: 12, empresa: "CONSTRUCTORA ITATA", rut: "76.632.596-3", ciudad: "QUILLON", of: 4, bod: 0, c40: 0, ban: 0, mensual: 340000, deuda: 680000, ultimoPago: null, estado: "critico", contacto: "" },
  { id: 13, empresa: "F B A", rut: "76.333.111-3", ciudad: "LAJA", of: 6, bod: 2, c40: 0, ban: 2, mensual: 1690000, deuda: 1690000, ultimoPago: null, estado: "atrasado", contacto: "" },
  { id: 14, empresa: "GONZALEZ GARCIA", rut: "77.851.400-1", ciudad: "PINTO", of: 4, bod: 2, c40: 0, ban: 2, mensual: 1360000, deuda: 1360000, ultimoPago: null, estado: "atrasado", contacto: "" },
  { id: 15, empresa: "HABOCK AVIATION", rut: "76.375.916-4", ciudad: "CHILLAN", of: 2, bod: 1, c40: 0, ban: 0, mensual: 510000, deuda: 720000, ultimoPago: null, estado: "critico", contacto: "" },
  { id: 16, empresa: "IANSA", rut: "91.550.000-5", ciudad: "CHILLÁN", of: 4, bod: 4, c40: 0, ban: 0, mensual: 2160000, deuda: 0, ultimoPago: "2024-03-01", estado: "al_dia", contacto: "Patricio Ávila" },
  { id: 17, empresa: "INACAP", rut: "60.711.000-K", ciudad: "CHILLÁN", of: 0, bod: 7, c40: 0, ban: 0, mensual: 840000, deuda: 1680000, ultimoPago: null, estado: "critico", contacto: "" },
  { id: 18, empresa: "INGESEP", rut: "76.030.744-0", ciudad: "CHILLAN", of: 2, bod: 0, c40: 0, ban: 0, mensual: 150000, deuda: 300000, ultimoPago: null, estado: "atrasado", contacto: "" },
  { id: 19, empresa: "ING PIACENZA", rut: "76.472.705-3", ciudad: "CHILLAN", of: 2, bod: 1, c40: 0, ban: 0, mensual: 470000, deuda: 1410000, ultimoPago: null, estado: "critico", contacto: "Isidoro Barra" },
  { id: 20, empresa: "ISOMETRIKA", rut: "77.629.144-7", ciudad: "CH. VIEJO", of: 3, bod: 2, c40: 0, ban: 0, mensual: 760000, deuda: 760000, ultimoPago: null, estado: "atrasado", contacto: "Norma" },
  { id: 21, empresa: "JOSE MANCILLA - PARRAL", rut: "77.504.542-6", ciudad: "PARRAL", of: 2, bod: 1, c40: 0, ban: 0, mensual: 340000, deuda: 1040000, ultimoPago: null, estado: "critico", contacto: "Bins" },
  { id: 22, empresa: "LIHUENCO", rut: "76.502.942-2", ciudad: "YUNGAY", of: 2, bod: 1, c40: 0, ban: 0, mensual: 240000, deuda: 240000, ultimoPago: null, estado: "atrasado", contacto: "Eddie" },
  { id: 23, empresa: "MARTINUS", rut: "77.125.449-7", ciudad: "CHILLÁN", of: 7, bod: 1, c40: 0, ban: 1, mensual: 1300000, deuda: 2600000, ultimoPago: null, estado: "critico", contacto: "" },
  { id: 24, empresa: "O H L A", rut: "76.906.179-7", ciudad: "CHILLAN", of: 20, bod: 8, c40: 0, ban: 7, mensual: 5010000, deuda: 10250000, ultimoPago: null, estado: "critico", contacto: "" },
  { id: 25, empresa: "PUENTES Y CALZADAS", rut: "59.291.940-0", ciudad: "PARRAL", of: 1, bod: 2, c40: 0, ban: 0, mensual: 430000, deuda: 430000, ultimoPago: null, estado: "atrasado", contacto: "" },
  { id: 26, empresa: "SEMILLAS 2000", rut: "76.102.328-4", ciudad: "CHILLAN", of: 1, bod: 0, c40: 2, ban: 0, mensual: 170000, deuda: 340000, ultimoPago: null, estado: "critico", contacto: "" },
  { id: 27, empresa: "STARKEN - AVANT SERVICE", rut: "96.794.750-4", ciudad: "CHILLÁN", of: 2, bod: 0, c40: 0, ban: 0, mensual: 280000, deuda: 280000, ultimoPago: null, estado: "atrasado", contacto: "" },
  { id: 28, empresa: "TAPUSA - Perales", rut: "76.530.518-7", ciudad: "TALCAHUANO", of: 14, bod: 0, c40: 0, ban: 1, mensual: 2020000, deuda: 14800000, ultimoPago: null, estado: "critico", contacto: "" },
  { id: 29, empresa: "TAPUSA - Esmeralda", rut: "76.530.518-7", ciudad: "TALCAHUANO", of: 5, bod: 0, c40: 0, ban: 0, mensual: 760000, deuda: 5320000, ultimoPago: null, estado: "critico", contacto: "" },
  { id: 30, empresa: "TESLA ENERGY", rut: "76.190.747-6", ciudad: "CHILLAN", of: 1, bod: 0, c40: 0, ban: 0, mensual: 170000, deuda: 0, ultimoPago: "2024-04-01", estado: "al_dia", contacto: "" },
];

const INITIAL_INVENTARIO = [
  { id: 1, tipo: "Oficina 20'", codigo: "OF-001", estado: "arrendado", cliente: "O H L A", ubicacion: "CHILLAN", fechaIngreso: "2023-01-15", valor: 170000 },
  { id: 2, tipo: "Oficina 20'", codigo: "OF-002", estado: "arrendado", cliente: "IANSA", ubicacion: "CHILLÁN", fechaIngreso: "2023-02-01", valor: 170000 },
  { id: 3, tipo: "Oficina 20'", codigo: "OF-003", estado: "disponible", cliente: "", ubicacion: "PATIO PRINCIPAL", fechaIngreso: "2024-01-10", valor: 170000 },
  { id: 4, tipo: "Bodega 20'", codigo: "BOD-001", estado: "arrendado", cliente: "INACAP", ubicacion: "CHILLÁN", fechaIngreso: "2023-03-20", valor: 130000 },
  { id: 5, tipo: "Bodega 20'", codigo: "BOD-002", estado: "disponible", cliente: "", ubicacion: "PATIO PRINCIPAL", fechaIngreso: "2024-02-05", valor: 130000 },
  { id: 6, tipo: "Container 40'", codigo: "C40-001", estado: "arrendado", cliente: "SEMILLAS 2000", ubicacion: "CHILLAN", fechaIngreso: "2023-06-10", valor: 300000 },
  { id: 7, tipo: "Container 40'", codigo: "C40-002", estado: "en_mantencion", cliente: "", ubicacion: "TALLER", fechaIngreso: "2022-11-01", valor: 300000 },
  { id: 8, tipo: "Baño", codigo: "BAN-001", estado: "arrendado", cliente: "BRUNDL - Pichilemu", ubicacion: "PICHILEMU", fechaIngreso: "2023-07-15", valor: 250000 },
  { id: 9, tipo: "Baño", codigo: "BAN-002", estado: "disponible", cliente: "", ubicacion: "PATIO PRINCIPAL", fechaIngreso: "2024-03-01", valor: 250000 },
  { id: 10, tipo: "Oficina 20'", codigo: "OF-004", estado: "vendido", cliente: "PARTICULAR", ubicacion: "ENTREGADO", fechaIngreso: "2022-05-01", valor: 0 },
];

const INITIAL_MOVIMIENTOS_BANCO = [
  { id: 1, fecha: "2024-04-15", descripcion: "TRANSFERENCIA TESLA ENERGY 76.190.747-6", monto: 202300, tipo: "abono" },
  { id: 2, fecha: "2024-04-12", descripcion: "TRANSF IANSA 91.550.000-5 ARRIENDO ABR", monto: 2570400, tipo: "abono" },
  { id: 3, fecha: "2024-04-10", descripcion: "PAGO STARKEN AVANT SERVICE", monto: 333200, tipo: "abono" },
  { id: 4, fecha: "2024-04-08", descripcion: "DEPOSITO AGRICOLA TOTORAL RUT 77.246.230-1", monto: 238000, tipo: "abono" },
  { id: 5, fecha: "2024-04-05", descripcion: "PAGO CALUMAC MARZO 2024", monto: 261800, tipo: "abono" },
];

const fmt = (n) => new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(n);
const today = new Date().toISOString().split("T")[0];

// ── COMPONENTES ───────────────────────────────────────────────────────────────

function Badge({ estado }) {
  const map = {
    al_dia: { label: "Al día", color: "#00c896", bg: "rgba(0,200,150,0.15)" },
    atrasado: { label: "Atrasado", color: "#f5a623", bg: "rgba(245,166,35,0.15)" },
    critico: { label: "Crítico", color: "#e8394a", bg: "rgba(232,57,74,0.15)" },
  };
  const s = map[estado] || map.al_dia;
  return (
    <span style={{ background: s.bg, color: s.color, border: `1px solid ${s.color}40`, borderRadius: 6, padding: "2px 10px", fontSize: 12, fontWeight: 700, letterSpacing: 0.5 }}>
      {s.label}
    </span>
  );
}

function StatCard({ icon, label, value, sub, color, onClick }) {
  return (
    <div onClick={onClick} style={{
      background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)",
      borderRadius: 16, padding: "22px 24px", cursor: onClick ? "pointer" : "default",
      transition: "all 0.2s", flex: 1, minWidth: 180,
    }}
      onMouseEnter={e => onClick && (e.currentTarget.style.background = "rgba(255,255,255,0.07)")}
      onMouseLeave={e => onClick && (e.currentTarget.style.background = "rgba(255,255,255,0.04)")}
    >
      <div style={{ fontSize: 28, marginBottom: 8 }}>{icon}</div>
      <div style={{ fontSize: 11, color: "#8899aa", fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 800, color: color || "#fff", fontFamily: "monospace" }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: "#66778a", marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

function ModalPago({ cliente, onClose, onConfirm }) {
  const [monto, setMonto] = useState(cliente.deuda);
  const [fecha, setFecha] = useState(today);
  const [nota, setNota] = useState("");
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "#0f1923", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 20, padding: 36, width: 420, maxWidth: "95vw" }}>
        <h3 style={{ margin: "0 0 20px", fontSize: 20, fontWeight: 800 }}>💳 Registrar Pago</h3>
        <div style={{ color: "#88aabb", marginBottom: 20, fontSize: 14 }}>{cliente.empresa}</div>
        <label style={lbl}>Monto recibido (CLP)</label>
        <input style={inp} type="number" value={monto} onChange={e => setMonto(+e.target.value)} />
        <label style={lbl}>Fecha de pago</label>
        <input style={inp} type="date" value={fecha} onChange={e => setFecha(e.target.value)} />
        <label style={lbl}>Nota</label>
        <input style={inp} type="text" value={nota} onChange={e => setNota(e.target.value)} placeholder="Ej: transferencia, depósito..." />
        <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
          <button style={{ ...btn, background: "#00c896", color: "#000", flex: 2 }} onClick={() => onConfirm(monto, fecha, nota)}>✓ Confirmar Pago</button>
          <button style={{ ...btn, background: "rgba(255,255,255,0.08)", flex: 1 }} onClick={onClose}>Cancelar</button>
        </div>
      </div>
    </div>
  );
}

function ModalCliente({ onClose, onSave, editar }) {
  const def = editar || { empresa: "", rut: "", ciudad: "", of: 0, bod: 0, c40: 0, ban: 0, mensual: 170000, deuda: 0, contacto: "", estado: "al_dia" };
  const [form, setForm] = useState(def);
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "#0f1923", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 20, padding: 36, width: 520, maxWidth: "95vw", maxHeight: "90vh", overflowY: "auto" }}>
        <h3 style={{ margin: "0 0 24px", fontSize: 20, fontWeight: 800 }}>{editar ? "✏️ Editar Cliente" : "➕ Nuevo Cliente"}</h3>
        {[["empresa","Empresa","text"],["rut","RUT","text"],["ciudad","Ciudad","text"],["contacto","Contacto","text"]].map(([k,l,t]) => (
          <div key={k}><label style={lbl}>{l}</label><input style={inp} type={t} value={form[k]} onChange={e => set(k, e.target.value)} /></div>
        ))}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[["of","Oficinas"],["bod","Bodegas"],["c40","Container 40'"],["ban","Baños"]].map(([k,l]) => (
            <div key={k}><label style={lbl}>{l}</label><input style={inp} type="number" min="0" value={form[k]} onChange={e => set(k, +e.target.value)} /></div>
          ))}
        </div>
        <label style={lbl}>Arriendo Mensual (CLP)</label>
        <input style={inp} type="number" value={form.mensual} onChange={e => set("mensual", +e.target.value)} />
        <label style={lbl}>Deuda Actual (CLP)</label>
        <input style={inp} type="number" value={form.deuda} onChange={e => set("deuda", +e.target.value)} />
        <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
          <button style={{ ...btn, background: "#00c896", color: "#000", flex: 2 }} onClick={() => onSave(form)}>✓ Guardar</button>
          <button style={{ ...btn, background: "rgba(255,255,255,0.08)", flex: 1 }} onClick={onClose}>Cancelar</button>
        </div>
      </div>
    </div>
  );
}

function ModalInventario({ onClose, onSave, editar }) {
  const def = editar || { tipo: "Oficina 20'", codigo: "", estado: "disponible", cliente: "", ubicacion: "", fechaIngreso: today, valor: 170000 };
  const [form, setForm] = useState(def);
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "#0f1923", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 20, padding: 36, width: 480, maxWidth: "95vw" }}>
        <h3 style={{ margin: "0 0 24px", fontSize: 20, fontWeight: 800 }}>{editar ? "✏️ Editar Unidad" : "➕ Nueva Unidad"}</h3>
        <label style={lbl}>Código</label>
        <input style={inp} value={form.codigo} onChange={e => set("codigo", e.target.value)} />
        <label style={lbl}>Tipo</label>
        <select style={inp} value={form.tipo} onChange={e => set("tipo", e.target.value)}>
          {["Oficina 20'","Bodega 20'","Container 40'","Baño"].map(t => <option key={t}>{t}</option>)}
        </select>
        <label style={lbl}>Estado</label>
        <select style={inp} value={form.estado} onChange={e => set("estado", e.target.value)}>
          {["disponible","arrendado","en_mantencion","vendido","nuevo_ingreso"].map(t => <option key={t}>{t}</option>)}
        </select>
        <label style={lbl}>Cliente (si está arrendado)</label>
        <input style={inp} value={form.cliente} onChange={e => set("cliente", e.target.value)} />
        <label style={lbl}>Ubicación</label>
        <input style={inp} value={form.ubicacion} onChange={e => set("ubicacion", e.target.value)} />
        <label style={lbl}>Fecha Ingreso</label>
        <input style={inp} type="date" value={form.fechaIngreso} onChange={e => set("fechaIngreso", e.target.value)} />
        <label style={lbl}>Valor Mensual (CLP)</label>
        <input style={inp} type="number" value={form.valor} onChange={e => set("valor", +e.target.value)} />
        <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
          <button style={{ ...btn, background: "#00c896", color: "#000", flex: 2 }} onClick={() => onSave(form)}>✓ Guardar</button>
          <button style={{ ...btn, background: "rgba(255,255,255,0.08)", flex: 1 }} onClick={onClose}>Cancelar</button>
        </div>
      </div>
    </div>
  );
}

const lbl = { display: "block", fontSize: 11, color: "#8899aa", fontWeight: 600, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 6, marginTop: 14 };
const inp = { width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, padding: "10px 14px", color: "#fff", fontSize: 14, outline: "none", boxSizing: "border-box" };
const btn = { padding: "12px 20px", borderRadius: 10, border: "none", cursor: "pointer", fontWeight: 700, fontSize: 14, color: "#fff" };

// ── APP PRINCIPAL ──────────────────────────────────────────────────────────────

export default function App() {
  const [tab, setTab] = useState("dashboard");
  const [clientes, setClientes] = useState(INITIAL_CLIENTES);
  const [inventario, setInventario] = useState(INITIAL_INVENTARIO);
  const [banco, setBanco] = useState(INITIAL_MOVIMIENTOS_BANCO);
  const [modalPago, setModalPago] = useState(null);
  const [modalCliente, setModalCliente] = useState(null);
  const [modalInv, setModalInv] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("todos");
  const [alertas, setAlertas] = useState([]);
  const [notifVisible, setNotifVisible] = useState(false);
  const [txtBanco, setTxtBanco] = useState("");
  const [analizando, setAnalizando] = useState(false);
  const [resultadoAnalisis, setResultadoAnalisis] = useState(null);

  // Generar alertas automáticas
  useEffect(() => {
    const nuevas = clientes
      .filter(c => c.estado === "critico" || c.estado === "atrasado")
      .map(c => ({
        id: c.id,
        empresa: c.empresa,
        deuda: c.deuda,
        meses: Math.round(c.deuda / c.mensual),
        nivel: c.estado,
      }));
    setAlertas(nuevas);
  }, [clientes]);

  // Estadísticas globales
  const totalDeuda = clientes.reduce((s, c) => s + c.deuda, 0);
  const totalMensual = clientes.reduce((s, c) => s + c.mensual, 0);
  const criticos = clientes.filter(c => c.estado === "critico").length;
  const alDia = clientes.filter(c => c.estado === "al_dia").length;
  const invArrendado = inventario.filter(i => i.estado === "arrendado").length;
  const invDisponible = inventario.filter(i => i.estado === "disponible").length;
  const invMant = inventario.filter(i => i.estado === "en_mantencion").length;
  const invVendido = inventario.filter(i => i.estado === "vendido").length;
  const invNuevo = inventario.filter(i => i.estado === "nuevo_ingreso").length;

  // Registrar pago
  const registrarPago = (clienteId, monto, fecha, nota) => {
    setClientes(prev => prev.map(c => {
      if (c.id !== clienteId) return c;
      const nuevaDeuda = Math.max(0, c.deuda - monto);
      const nuevoEstado = nuevaDeuda === 0 ? "al_dia" : nuevaDeuda > c.mensual * 2 ? "critico" : "atrasado";
      return { ...c, deuda: nuevaDeuda, ultimoPago: fecha, estado: nuevoEstado };
    }));
    setBanco(prev => [{
      id: prev.length + 1, fecha, descripcion: `PAGO ${clientes.find(c => c.id === clienteId)?.empresa} - ${nota || "Manual"}`, monto, tipo: "abono"
    }, ...prev]);
    setModalPago(null);
  };

  // Analizar cartola banco con IA
  const analizarCartola = async () => {
    if (!txtBanco.trim()) return;
    setAnalizando(true);
    setResultadoAnalisis(null);
    try {
      const empresasLista = clientes.map(c => `${c.empresa} (RUT: ${c.rut}, deuda: ${fmt(c.deuda)})`).join("\n");
      const prompt = `Eres un asistente contable. Analiza estos movimientos de cartola bancaria y determina qué empresas de la lista realizaron pagos.

EMPRESAS CON DEUDA:
${empresasLista}

MOVIMIENTOS DE CARTOLA:
${txtBanco}

Responde SOLO en JSON con este formato exacto:
{
  "pagos_detectados": [
    {"empresa": "NOMBRE EXACTO DE LA LISTA", "monto": 0, "fecha": "YYYY-MM-DD", "descripcion": "texto del movimiento"}
  ],
  "sin_identificar": ["descripción movimiento que no corresponde a ninguna empresa"],
  "resumen": "texto breve del análisis"
}`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }]
        })
      });
      const data = await response.json();
      const text = data.content.map(i => i.text || "").join("");
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setResultadoAnalisis(parsed);
    } catch (err) {
      setResultadoAnalisis({ error: "Error al analizar. Intenta de nuevo." });
    }
    setAnalizando(false);
  };

  // Aplicar pagos detectados por IA
  const aplicarPagosIA = () => {
    if (!resultadoAnalisis?.pagos_detectados) return;
    resultadoAnalisis.pagos_detectados.forEach(p => {
      const cliente = clientes.find(c => c.empresa === p.empresa);
      if (cliente) registrarPago(cliente.id, p.monto, p.fecha, "Detectado automáticamente en cartola");
    });
    setResultadoAnalisis(null);
    setTxtBanco("");
  };

  const clientesFiltrados = clientes.filter(c => {
    const matchBusq = c.empresa.toLowerCase().includes(busqueda.toLowerCase()) || c.rut.includes(busqueda) || c.ciudad.toLowerCase().includes(busqueda.toLowerCase());
    const matchEstado = filtroEstado === "todos" || c.estado === filtroEstado;
    return matchBusq && matchEstado;
  });

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "clientes", label: "Clientes", icon: "🏢" },
    { id: "inventario", label: "Contenedores", icon: "📦" },
    { id: "banco", label: "Cartola Banco", icon: "🏦" },
    { id: "alertas", label: `Alertas${alertas.length > 0 ? ` (${alertas.length})` : ""}`, icon: "🔔" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#07111a", color: "#e0eaf4", fontFamily: "'Outfit', 'Segoe UI', sans-serif" }}>
      {/* Header */}
      <div style={{ background: "rgba(0,0,0,0.4)", borderBottom: "1px solid rgba(255,255,255,0.07)", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100, backdropFilter: "blur(12px)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 0" }}>
          <div style={{ width: 36, height: 36, background: "linear-gradient(135deg, #00c896, #0098ff)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>📦</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 17, letterSpacing: -0.5 }}>ContainerManager</div>
            <div style={{ fontSize: 11, color: "#5577aa", fontWeight: 500 }}>Sistema de Gestión de Contenedores</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {alertas.filter(a => a.nivel === "critico").length > 0 && (
            <div style={{ background: "rgba(232,57,74,0.2)", border: "1px solid rgba(232,57,74,0.4)", borderRadius: 8, padding: "6px 14px", fontSize: 13, color: "#e8394a", fontWeight: 700, cursor: "pointer" }} onClick={() => setTab("alertas")}>
              🚨 {alertas.filter(a => a.nivel === "critico").length} críticos
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ padding: "0 32px", background: "rgba(0,0,0,0.2)", borderBottom: "1px solid rgba(255,255,255,0.05)", display: "flex", gap: 2 }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            background: tab === t.id ? "rgba(0,200,150,0.12)" : "transparent",
            border: "none", borderBottom: tab === t.id ? "2px solid #00c896" : "2px solid transparent",
            color: tab === t.id ? "#00c896" : "#6688aa", padding: "14px 20px", cursor: "pointer",
            fontSize: 14, fontWeight: 600, display: "flex", alignItems: "center", gap: 8, transition: "all 0.2s"
          }}>{t.icon} {t.label}</button>
        ))}
      </div>

      <div style={{ padding: "28px 32px", maxWidth: 1400, margin: "0 auto" }}>

        {/* ── DASHBOARD ── */}
        {tab === "dashboard" && (
          <div>
            <h2 style={{ margin: "0 0 24px", fontWeight: 800, fontSize: 24 }}>Resumen General</h2>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 28 }}>
              <StatCard icon="💰" label="Deuda Total" value={fmt(totalDeuda)} sub={`${clientes.filter(c=>c.deuda>0).length} empresas con saldo`} color="#e8394a" />
              <StatCard icon="📅" label="Facturación Mensual" value={fmt(totalMensual)} sub={`${clientes.length} contratos activos`} color="#00c896" />
              <StatCard icon="🚨" label="Cuentas Críticas" value={criticos} sub="Más de 2 meses de atraso" color="#e8394a" onClick={() => setTab("alertas")} />
              <StatCard icon="✅" label="Al Día" value={alDia} sub="Pagos vigentes" color="#00c896" />
            </div>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 28 }}>
              <StatCard icon="🔴" label="En Arriendo" value={invArrendado} sub="Unidades activas" color="#0098ff" onClick={() => setTab("inventario")} />
              <StatCard icon="🟢" label="Disponibles" value={invDisponible} sub="Listas para arrendar" color="#00c896" onClick={() => setTab("inventario")} />
              <StatCard icon="🔧" label="En Mantención" value={invMant} sub="Fuera de servicio" color="#f5a623" onClick={() => setTab("inventario")} />
              <StatCard icon="🆕" label="Nuevos Ingresos" value={invNuevo} sub="Unidades recientes" color="#aa88ff" onClick={() => setTab("inventario")} />
            </div>

            {/* Top deudores */}
            <h3 style={{ margin: "0 0 16px", fontWeight: 700 }}>🔴 Top Deudores</h3>
            <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 16, overflow: "hidden", border: "1px solid rgba(255,255,255,0.07)" }}>
              {[...clientes].filter(c => c.deuda > 0).sort((a, b) => b.deuda - a.deuda).slice(0, 8).map((c, i) => (
                <div key={c.id} style={{ display: "flex", alignItems: "center", padding: "14px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", gap: 16 }}>
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: i < 3 ? "rgba(232,57,74,0.2)" : "rgba(245,166,35,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: i < 3 ? "#e8394a" : "#f5a623", flexShrink: 0 }}>{i + 1}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{c.empresa}</div>
                    <div style={{ fontSize: 12, color: "#5577aa" }}>{c.ciudad} · {c.rut}</div>
                  </div>
                  <Badge estado={c.estado} />
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontWeight: 800, color: "#e8394a", fontSize: 16 }}>{fmt(c.deuda)}</div>
                    <div style={{ fontSize: 12, color: "#5577aa" }}>{Math.round(c.deuda / c.mensual)} meses</div>
                  </div>
                  <button onClick={() => setModalPago(c)} style={{ ...btn, background: "rgba(0,200,150,0.15)", color: "#00c896", border: "1px solid rgba(0,200,150,0.3)", padding: "8px 16px", fontSize: 13 }}>💳 Pago</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── CLIENTES ── */}
        {tab === "clientes" && (
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
              <h2 style={{ margin: 0, fontWeight: 800, fontSize: 24 }}>Empresas Arrendatarias</h2>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <input style={{ ...inp, width: 220 }} placeholder="🔍 Buscar empresa, RUT, ciudad..." value={busqueda} onChange={e => setBusqueda(e.target.value)} />
                <select style={{ ...inp, width: 160 }} value={filtroEstado} onChange={e => setFiltroEstado(e.target.value)}>
                  <option value="todos">Todos</option>
                  <option value="al_dia">Al día</option>
                  <option value="atrasado">Atrasado</option>
                  <option value="critico">Crítico</option>
                </select>
                <button style={{ ...btn, background: "linear-gradient(135deg, #00c896, #0098ff)", color: "#000" }} onClick={() => setModalCliente({})}>➕ Nuevo cliente</button>
              </div>
            </div>
            <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 16, overflow: "hidden", border: "1px solid rgba(255,255,255,0.07)" }}>
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 80px 80px 80px 1fr 1fr 120px", padding: "10px 20px", fontSize: 11, color: "#5577aa", fontWeight: 700, letterSpacing: 0.8, borderBottom: "1px solid rgba(255,255,255,0.07)", textTransform: "uppercase" }}>
                <span>Empresa</span><span>Ciudad</span><span>Mensual</span><span style={{textAlign:'center'}}>OF</span><span style={{textAlign:'center'}}>BOD</span><span style={{textAlign:'center'}}>40'</span><span>Deuda</span><span>Estado</span><span></span>
              </div>
              {clientesFiltrados.map(c => (
                <div key={c.id} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 80px 80px 80px 1fr 1fr 120px", padding: "14px 20px", borderBottom: "1px solid rgba(255,255,255,0.04)", alignItems: "center", transition: "background 0.15s" }}
                  onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.03)"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{c.empresa}</div>
                    <div style={{ fontSize: 11, color: "#5577aa" }}>{c.rut}</div>
                  </div>
                  <div style={{ fontSize: 13, color: "#88aabb" }}>{c.ciudad}</div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{fmt(c.mensual)}</div>
                  <div style={{ textAlign: "center", fontWeight: 700, color: c.of > 0 ? "#0098ff" : "#445566" }}>{c.of}</div>
                  <div style={{ textAlign: "center", fontWeight: 700, color: c.bod > 0 ? "#f5a623" : "#445566" }}>{c.bod}</div>
                  <div style={{ textAlign: "center", fontWeight: 700, color: c.c40 > 0 ? "#aa88ff" : "#445566" }}>{c.c40}</div>
                  <div style={{ fontWeight: 700, color: c.deuda > 0 ? "#e8394a" : "#00c896", fontSize: 14 }}>{c.deuda > 0 ? fmt(c.deuda) : "✓ Sin deuda"}</div>
                  <Badge estado={c.estado} />
                  <div style={{ display: "flex", gap: 6 }}>
                    {c.deuda > 0 && <button onClick={() => setModalPago(c)} style={{ ...btn, background: "rgba(0,200,150,0.15)", color: "#00c896", padding: "6px 12px", fontSize: 12, border: "1px solid rgba(0,200,150,0.3)" }}>💳</button>}
                    <button onClick={() => setModalCliente(c)} style={{ ...btn, background: "rgba(255,255,255,0.08)", color: "#aabbcc", padding: "6px 12px", fontSize: 12 }}>✏️</button>
                    <button onClick={() => setClientes(prev => prev.filter(x => x.id !== c.id))} style={{ ...btn, background: "rgba(232,57,74,0.1)", color: "#e8394a", padding: "6px 12px", fontSize: 12 }}>🗑</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── INVENTARIO ── */}
        {tab === "inventario" && (
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
              <h2 style={{ margin: 0, fontWeight: 800, fontSize: 24 }}>Inventario de Contenedores</h2>
              <button style={{ ...btn, background: "linear-gradient(135deg, #00c896, #0098ff)", color: "#000" }} onClick={() => setModalInv({})}>➕ Nueva unidad</button>
            </div>
            <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
              {[
                { estado: "arrendado", label: "Arrendados", color: "#0098ff", count: invArrendado },
                { estado: "disponible", label: "Disponibles", color: "#00c896", count: invDisponible },
                { estado: "en_mantencion", label: "Mantención", color: "#f5a623", count: invMant },
                { estado: "vendido", label: "Vendidos", color: "#8899aa", count: invVendido },
                { estado: "nuevo_ingreso", label: "Nuevos", color: "#aa88ff", count: invNuevo },
              ].map(x => (
                <div key={x.estado} style={{ background: `rgba(${x.color === "#0098ff" ? "0,152,255" : x.color === "#00c896" ? "0,200,150" : x.color === "#f5a623" ? "245,166,35" : x.color === "#aa88ff" ? "170,136,255" : "136,153,170"},0.12)`, border: `1px solid ${x.color}40`, borderRadius: 12, padding: "12px 20px", display: "flex", gap: 10, alignItems: "center" }}>
                  <span style={{ fontSize: 22, fontWeight: 800, color: x.color }}>{x.count}</span>
                  <span style={{ fontSize: 13, color: "#8899aa" }}>{x.label}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
              {inventario.map(u => {
                const colorMap = { arrendado: "#0098ff", disponible: "#00c896", en_mantencion: "#f5a623", vendido: "#8899aa", nuevo_ingreso: "#aa88ff" };
                const color = colorMap[u.estado] || "#8899aa";
                return (
                  <div key={u.id} style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${color}30`, borderRadius: 16, padding: 20, transition: "all 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = `${color}80`}
                    onMouseLeave={e => e.currentTarget.style.borderColor = `${color}30`}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: 16 }}>{u.codigo}</div>
                        <div style={{ fontSize: 13, color: "#8899aa", marginTop: 2 }}>{u.tipo}</div>
                      </div>
                      <span style={{ background: `${color}20`, color, border: `1px solid ${color}40`, borderRadius: 8, padding: "3px 10px", fontSize: 11, fontWeight: 700 }}>
                        {u.estado.replace("_", " ").toUpperCase()}
                      </span>
                    </div>
                    {u.cliente && <div style={{ fontSize: 13, color: "#aabbcc", marginBottom: 4 }}>👥 {u.cliente}</div>}
                    <div style={{ fontSize: 13, color: "#8899aa", marginBottom: 4 }}>📍 {u.ubicacion}</div>
                    <div style={{ fontSize: 13, color: "#8899aa", marginBottom: 12 }}>📅 Ingreso: {u.fechaIngreso}</div>
                    {u.valor > 0 && <div style={{ fontWeight: 700, color: "#00c896", fontSize: 15 }}>{fmt(u.valor)}/mes</div>}
                    <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                      <button onClick={() => setModalInv(u)} style={{ ...btn, background: "rgba(255,255,255,0.08)", color: "#aabbcc", padding: "7px 14px", fontSize: 12, flex: 1 }}>✏️ Editar</button>
                      <button onClick={() => setInventario(prev => prev.filter(x => x.id !== u.id))} style={{ ...btn, background: "rgba(232,57,74,0.1)", color: "#e8394a", padding: "7px 14px", fontSize: 12 }}>🗑</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── BANCO ── */}
        {tab === "banco" && (
          <div>
            <h2 style={{ margin: "0 0 8px", fontWeight: 800, fontSize: 24 }}>🏦 Análisis de Cartola Bancaria</h2>
            <p style={{ color: "#6688aa", marginBottom: 24, fontSize: 14 }}>Pega el texto de tu cartola bancaria y la IA detectará automáticamente qué empresas realizaron pagos.</p>

            <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 16, padding: 24, border: "1px solid rgba(255,255,255,0.07)", marginBottom: 24 }}>
              <label style={{ ...lbl, marginTop: 0 }}>Texto de la cartola (copia y pega desde tu banco)</label>
              <textarea
                style={{ ...inp, minHeight: 160, resize: "vertical", fontFamily: "monospace", fontSize: 13 }}
                placeholder={"Ejemplo:\n2024-04-15  TRANSF TESLA ENERGY RUT 76.190.747-6  $202.300\n2024-04-14  PAGO IANSA ARRIENDO ABRIL  $2.570.400\n2024-04-12  DEPÓSITO AGRICOLA MONTAJES  $202.300\n..."}
                value={txtBanco}
                onChange={e => setTxtBanco(e.target.value)}
              />
              <button
                style={{ ...btn, background: analizando ? "rgba(0,200,150,0.3)" : "linear-gradient(135deg, #00c896, #0098ff)", color: "#000", marginTop: 14, padding: "14px 28px", fontSize: 15 }}
                onClick={analizarCartola}
                disabled={analizando}
              >
                {analizando ? "⏳ Analizando con IA..." : "🤖 Analizar con IA"}
              </button>
            </div>

            {resultadoAnalisis && !resultadoAnalisis.error && (
              <div style={{ background: "rgba(0,200,150,0.06)", border: "1px solid rgba(0,200,150,0.25)", borderRadius: 16, padding: 24, marginBottom: 24 }}>
                <h3 style={{ margin: "0 0 16px", color: "#00c896" }}>✅ Resultados del Análisis</h3>
                <p style={{ color: "#aabbcc", fontSize: 14, marginBottom: 20 }}>{resultadoAnalisis.resumen}</p>
                {resultadoAnalisis.pagos_detectados?.length > 0 && (
                  <>
                    <h4 style={{ margin: "0 0 12px", fontSize: 14, color: "#88bbcc" }}>Pagos Detectados:</h4>
                    {resultadoAnalisis.pagos_detectados.map((p, i) => (
                      <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 16px", background: "rgba(0,200,150,0.08)", borderRadius: 10, marginBottom: 8, alignItems: "center" }}>
                        <div>
                          <div style={{ fontWeight: 700 }}>{p.empresa}</div>
                          <div style={{ fontSize: 12, color: "#8899aa" }}>{p.fecha} · {p.descripcion}</div>
                        </div>
                        <div style={{ fontWeight: 800, color: "#00c896", fontSize: 16 }}>{fmt(p.monto)}</div>
                      </div>
                    ))}
                    <button style={{ ...btn, background: "#00c896", color: "#000", marginTop: 16, padding: "12px 24px" }} onClick={aplicarPagosIA}>
                      ✓ Aplicar todos los pagos y actualizar deudas
                    </button>
                  </>
                )}
                {resultadoAnalisis.sin_identificar?.length > 0 && (
                  <div style={{ marginTop: 16 }}>
                    <h4 style={{ margin: "0 0 8px", fontSize: 14, color: "#f5a623" }}>Sin identificar:</h4>
                    {resultadoAnalisis.sin_identificar.map((s, i) => <div key={i} style={{ fontSize: 13, color: "#8899aa", padding: "4px 0" }}>· {s}</div>)}
                  </div>
                )}
              </div>
            )}

            {resultadoAnalisis?.error && (
              <div style={{ background: "rgba(232,57,74,0.1)", border: "1px solid rgba(232,57,74,0.3)", borderRadius: 12, padding: 16, color: "#e8394a", marginBottom: 24 }}>⚠️ {resultadoAnalisis.error}</div>
            )}

            <h3 style={{ margin: "0 0 16px", fontWeight: 700 }}>Últimos movimientos registrados</h3>
            <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 16, overflow: "hidden", border: "1px solid rgba(255,255,255,0.07)" }}>
              {banco.map(m => (
                <div key={m.id} style={{ display: "flex", justifyContent: "space-between", padding: "14px 20px", borderBottom: "1px solid rgba(255,255,255,0.04)", alignItems: "center" }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{m.descripcion}</div>
                    <div style={{ fontSize: 12, color: "#5577aa", marginTop: 2 }}>{m.fecha}</div>
                  </div>
                  <div style={{ fontWeight: 800, color: "#00c896", fontSize: 16 }}>+{fmt(m.monto)}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── ALERTAS ── */}
        {tab === "alertas" && (
          <div>
            <h2 style={{ margin: "0 0 8px", fontWeight: 800, fontSize: 24 }}>🔔 Alertas de Morosidad</h2>
            <p style={{ color: "#6688aa", marginBottom: 24, fontSize: 14 }}>Empresas con pagos atrasados que requieren seguimiento inmediato.</p>
            {alertas.filter(a => a.nivel === "critico").length > 0 && (
              <>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#e8394a", animation: "pulse 1.5s infinite" }} />
                  <h3 style={{ margin: 0, color: "#e8394a", fontSize: 17 }}>Crítico — Acción Inmediata Requerida</h3>
                </div>
                {alertas.filter(a => a.nivel === "critico").map(a => (
                  <div key={a.id} style={{ background: "rgba(232,57,74,0.07)", border: "1px solid rgba(232,57,74,0.3)", borderRadius: 14, padding: 20, marginBottom: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: 16 }}>{a.empresa}</div>
                      <div style={{ color: "#e8394a", fontSize: 14, marginTop: 4 }}>⏰ {a.meses} meses sin pago · Deuda: {fmt(a.deuda)}</div>
                    </div>
                    <button onClick={() => { setModalPago(clientes.find(c => c.id === a.id)); setTab("clientes"); }} style={{ ...btn, background: "rgba(232,57,74,0.2)", color: "#e8394a", border: "1px solid rgba(232,57,74,0.4)" }}>
                      💳 Gestionar Pago
                    </button>
                  </div>
                ))}
              </>
            )}
            {alertas.filter(a => a.nivel === "atrasado").length > 0 && (
              <>
                <h3 style={{ margin: "24px 0 12px", color: "#f5a623", fontSize: 17 }}>⚠️ Atrasado — Seguimiento Necesario</h3>
                {alertas.filter(a => a.nivel === "atrasado").map(a => (
                  <div key={a.id} style={{ background: "rgba(245,166,35,0.06)", border: "1px solid rgba(245,166,35,0.25)", borderRadius: 14, padding: 20, marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 15 }}>{a.empresa}</div>
                      <div style={{ color: "#f5a623", fontSize: 13, marginTop: 4 }}>⏰ {a.meses} meses · Deuda: {fmt(a.deuda)}</div>
                    </div>
                    <button onClick={() => { setModalPago(clientes.find(c => c.id === a.id)); }} style={{ ...btn, background: "rgba(245,166,35,0.15)", color: "#f5a623", border: "1px solid rgba(245,166,35,0.3)", fontSize: 13 }}>
                      💳 Pago
                    </button>
                  </div>
                ))}
              </>
            )}
            {alertas.length === 0 && (
              <div style={{ textAlign: "center", padding: 60, color: "#00c896" }}>
                <div style={{ fontSize: 56 }}>🎉</div>
                <div style={{ fontSize: 20, fontWeight: 700, marginTop: 16 }}>¡Todo al día!</div>
                <div style={{ color: "#5577aa", marginTop: 8 }}>No hay alertas de morosidad activas.</div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modales */}
      {modalPago && <ModalPago cliente={modalPago} onClose={() => setModalPago(null)} onConfirm={(m, f, n) => registrarPago(modalPago.id, m, f, n)} />}
      {modalCliente !== null && (
        <ModalCliente
          editar={modalCliente.id ? modalCliente : null}
          onClose={() => setModalCliente(null)}
          onSave={(form) => {
            if (form.id) {
              setClientes(prev => prev.map(c => c.id === form.id ? { ...c, ...form } : c));
            } else {
              setClientes(prev => [...prev, { ...form, id: Date.now(), ultimoPago: null, estado: form.deuda > 0 ? "atrasado" : "al_dia" }]);
            }
            setModalCliente(null);
          }}
        />
      )}
      {modalInv !== null && (
        <ModalInventario
          editar={modalInv.id ? modalInv : null}
          onClose={() => setModalInv(null)}
          onSave={(form) => {
            if (form.id) {
              setInventario(prev => prev.map(u => u.id === form.id ? { ...u, ...form } : u));
            } else {
              setInventario(prev => [...prev, { ...form, id: Date.now() }]);
            }
            setModalInv(null);
          }}
        />
      )}

      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; } 
        ::-webkit-scrollbar-track { background: rgba(255,255,255,0.03); }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.12); border-radius: 3px; }
        select option { background: #0f1923; }
      `}</style>
    </div>
  );
}
