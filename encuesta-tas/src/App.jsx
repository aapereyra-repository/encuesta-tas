import { useState } from "react";

const Y = "#FFFF00";
const B = "#222222";

const HenryLogo = () => (
  <svg width="260" height="70" viewBox="0 0 260 70" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Letras HENRY en negro grande — el logo va sobre fondo claro */}
    <text x="0" y="62" fontFamily="'Arial Black','Impact',sans-serif" fontWeight="900" fontSize="68" fill={B} letterSpacing="-2">HENRY</text>
    {/* Estela amarilla: desde abajo-izquierda en diagonal curva hasta el cohete */}
    <path d="M18 68 Q80 52 148 28 L150 22 Q82 44 16 62 Z" fill={Y}/>
    {/* Cohete blanco entre N y R (~posición x=152) */}
    <ellipse cx="155" cy="25" rx="9" ry="6" fill="#f0f0e8" transform="rotate(-18 155 25)"/>
    <path d="M161 20 Q170 25 161 30 Z" fill="#f0f0e8"/>
    <path d="M149 30 L144 36 L152 32 Z" fill="#f0f0e8"/>
    <path d="M149 20 L144 14 L152 18 Z" fill="#f0f0e8"/>
  </svg>
);

export default function EncuestaTAs() {
  const [carrera, setCarrera] = useState('');
  const [habilidades, setHabilidades] = useState('');
  const [formato, setFormato] = useState('');
  const [otroFormato, setOtroFormato] = useState('');
  const [horario, setHorario] = useState('');
  const [pais, setPais] = useState('');
  const [sugerencias, setSugerencias] = useState('');
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = async () => {
    if (!carrera || !habilidades || !formato || !horario || !pais) return;
    if (formato === 'Otro' && !otroFormato) return;

    const AIRTABLE_TOKEN = 'patTLc63QSmnUzSkb.9deb20ca5cd446c16fe1a2b10b95cf7069b9477e5abe63fafd12616e2a39c4a4';
    const BASE_ID = 'appgivUD2UpGNEtmE';
    const TABLE_NAME = 'TAs | Encuesta capacitaciones';

    try {
      await fetch(`https://api.airtable.com/v0/${BASE_ID}/${encodeURIComponent(TABLE_NAME)}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${AIRTABLE_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fields: {
            'Carrera': carrera,
            'Habilidades': habilidades,
            'Formato': formato === 'Otro' ? otroFormato : formato,
            'Horario': horario,
            'País': pais,
            'Sugerencias': sugerencias,
            'Fecha': new Date().toISOString(),
          }
        })
      });
      setEnviado(true);
    } catch (err) {
      alert('Hubo un error al enviar. Por favor intentá de nuevo.');
    }
  };

  const handleReset = () => {
    setCarrera(''); setHabilidades(''); setFormato('');
    setOtroFormato(''); setHorario(''); setPais('');
    setSugerencias(''); setEnviado(false);
  };

  const isValid = carrera && habilidades && formato && horario && pais &&
    (formato !== 'Otro' || otroFormato);

  const inputStyle = {
    width: '100%', padding: '12px 14px', borderRadius: '8px',
    border: '2px solid #ddd', fontSize: '15px', color: B,
    background: '#f9f9f9', outline: 'none', boxSizing: 'border-box',
    marginTop: '8px', fontFamily: "'Inter', sans-serif", transition: 'border-color 0.2s',
  };
  const labelStyle = {
    display: 'block', fontWeight: 600, color: B,
    fontSize: '15px', marginBottom: '2px', fontFamily: "'Inter', sans-serif"
  };
  const fieldWrap = { marginBottom: '24px' };
  const hintStyle = { fontSize: '13px', color: '#888', marginTop: '5px', fontFamily: "'Inter', sans-serif" };

  if (enviado) {
    return (
      <div style={{ minHeight: '100vh', background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', fontFamily: "'Inter', sans-serif" }}>
        <div style={{ background: 'white', borderRadius: '16px', padding: '48px 40px', maxWidth: '480px', width: '100%', textAlign: 'center', border: `2px solid ${Y}`, boxShadow: '0 4px 24px rgba(0,0,0,0.08)' }}>
          {/* Logo en confirmación — fondo negro para que se vea */}
          <div style={{ background: B, borderRadius: '10px', display: 'inline-block', padding: '10px 20px', marginBottom: '24px' }}>
            <HenryLogo />
          </div>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🚀</div>
          <h2 style={{ color: B, fontSize: '24px', fontWeight: 900, marginBottom: '12px', fontFamily: "'Anybody','Arial Black',sans-serif" }}>¡Respuesta enviada!</h2>
          <p style={{ color: '#555', fontSize: '15px', lineHeight: 1.7, marginBottom: '32px' }}>
            Tu opinión es clave para construir los mejores workshops posibles. ¡El equipo de Henry te lo agradece!
          </p>
          <p style={{ color: B, fontWeight: 700, fontSize: '16px', marginBottom: '28px' }}>¡Gracias por tu tiempo!</p>
          <button onClick={handleReset} style={{ background: Y, color: B, border: 'none', borderRadius: '8px', padding: '14px 32px', fontSize: '15px', fontWeight: 700, cursor: 'pointer', fontFamily: "'Inter', sans-serif" }}>
            Enviar otra respuesta
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Anybody:wght@700;900&display=swap');
        select option { background: white; color: #222; }
        input::placeholder, textarea::placeholder { color: #aaa; }
        select:focus, input:focus, textarea:focus { border-color: #FFFF00 !important; outline: none; }
      `}</style>
      <div style={{ minHeight: '100vh', background: 'white', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '32px 16px', fontFamily: "'Inter', sans-serif" }}>
        <div style={{ background: 'white', borderRadius: '16px', padding: '40px 36px', maxWidth: '560px', width: '100%', boxShadow: '0 4px 32px rgba(0,0,0,0.10)', border: '1px solid #eee' }}>

          {/* Logo sobre fondo negro */}
          <div style={{ background: B, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '14px 24px', marginBottom: '28px' }}>
            <HenryLogo />
          </div>

          {/* Título */}
          <h2 style={{ color: B, fontSize: '22px', fontWeight: 900, fontFamily: "'Anybody','Arial Black',sans-serif", margin: '0 0 4px', textAlign: 'center', letterSpacing: '-0.3px' }}>
            Workshops para TAs
          </h2>
          <p style={{ color: '#888', fontSize: '13px', textAlign: 'center', marginBottom: '24px' }}>¡Queremos escucharte!</p>
          <div style={{ width: '48px', height: '3px', background: Y, borderRadius: '2px', margin: '0 auto 28px' }} />

          {/* Intro */}
          <div style={{ background: '#fffde7', borderRadius: '10px', padding: '16px 18px', marginBottom: '32px', borderLeft: `4px solid ${Y}` }}>
            <p style={{ margin: 0, color: '#444', fontSize: '14px', lineHeight: 1.75, fontFamily: "'Inter', sans-serif" }}>
              Estamos preparando workshops para ustedes, los TAs, y queremos que estén pensados en función de lo que realmente les interesa y aporta valor. Sus respuestas son clave para construirlos. ¡Gracias por su tiempo! 🚀
            </p>
          </div>

          {/* Campo 1 */}
          <div style={fieldWrap}>
            <label style={labelStyle}>¿De qué carrera sos Teaching Assistant? <span style={{ color: 'red' }}>*</span></label>
            <select value={carrera} onChange={e => setCarrera(e.target.value)} style={inputStyle}>
              <option value="">Seleccioná una opción</option>
              <option value="Full Stack">Full Stack</option>
              <option value="Data Science">Data Science</option>
              <option value="AI Automation">AI Automation</option>
              <option value="AI Engineering">AI Engineering</option>
            </select>
          </div>

          {/* Campo 2 */}
          <div style={fieldWrap}>
            <label style={labelStyle}>¿Qué habilidades te gustaría desarrollar más en tu rol? <span style={{ color: 'red' }}>*</span></label>
            <textarea
              value={habilidades}
              onChange={e => setHabilidades(e.target.value)}
              placeholder="Ej: comunicación, manejo de grupos, herramientas técnicas..."
              rows={4}
              style={{ ...inputStyle, resize: 'vertical' }}
            />
          </div>

          {/* Campo 3 */}
          <div style={fieldWrap}>
            <label style={labelStyle}>¿Qué formato preferirías para los workshops? <span style={{ color: 'red' }}>*</span></label>
            <select value={formato} onChange={e => setFormato(e.target.value)} style={inputStyle}>
              <option value="">Seleccioná una opción</option>
              <option value="Específicos por carrera">Sesiones específicas por carrera</option>
              <option value="Generales para todos">Sesiones generales para todos los TAs</option>
              <option value="Otro">Otro</option>
            </select>
            {formato === 'Otro' && (
              <input
                type="text"
                value={otroFormato}
                onChange={e => setOtroFormato(e.target.value)}
                placeholder="Especificá qué formato te gustaría..."
                style={{ ...inputStyle, marginTop: '10px' }}
              />
            )}
          </div>

          {/* Campo 4 */}
          <div style={fieldWrap}>
            <label style={labelStyle}>¿En qué horario tenés mayor disponibilidad? <span style={{ color: 'red' }}>*</span></label>
            <select value={horario} onChange={e => setHorario(e.target.value)} style={inputStyle}>
              <option value="">Seleccioná una opción</option>
              <option value="Mañana">Mañana (9:00 – 12:00)</option>
              <option value="Tarde">Tarde (14:00 – 18:00)</option>
              <option value="Noche">Noche (19:00 – 21:00)</option>
            </select>
            <p style={hintStyle}>Indicanos también tu país para considerar diferencias horarias.</p>
            <input
              type="text"
              value={pais}
              onChange={e => setPais(e.target.value)}
              placeholder="Tu país"
              style={{ ...inputStyle, marginTop: '8px' }}
            />
          </div>

          {/* Campo 5 */}
          <div style={fieldWrap}>
            <label style={labelStyle}>¿Tenés alguna sugerencia adicional? <span style={{ color: '#aaa', fontWeight: 400 }}>(Opcional)</span></label>
            <textarea
              value={sugerencias}
              onChange={e => setSugerencias(e.target.value)}
              placeholder="Cualquier comentario o idea es bienvenida..."
              rows={3}
              style={{ ...inputStyle, resize: 'vertical' }}
            />
          </div>

          {/* Botón */}
          <button
            onClick={handleSubmit}
            disabled={!isValid}
            style={{
              width: '100%', padding: '15px', borderRadius: '8px', border: 'none',
              background: isValid ? Y : '#eee',
              color: isValid ? B : '#aaa',
              fontSize: '15px', fontWeight: 700, cursor: isValid ? 'pointer' : 'not-allowed',
              transition: 'all 0.2s', fontFamily: "'Inter', sans-serif", letterSpacing: '0.3px'
            }}
          >
            Enviar respuestas 🚀
          </button>

          {/* Un solo gracias */}
          <p style={{ textAlign: 'center', fontSize: '13px', color: '#999', marginTop: '20px', fontFamily: "'Inter', sans-serif" }}>
            ¡Gracias por tu tiempo! · Los campos con <span style={{ color: 'red' }}>*</span> son obligatorios
          </p>
        </div>
      </div>
    </>
  );
}
