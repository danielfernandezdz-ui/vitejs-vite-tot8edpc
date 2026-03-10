import { useState } from 'react';

const trabajadores = [
  'Ana García',
  'Carlos López',
  'María Martínez',
  'José Rodríguez',
  'Laura Sánchez',
  'Pedro González',
  'Isabel Fernández',
  'Miguel Torres',
  'Carmen Díaz',
  'Francisco Ruiz',
];

const CheckIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const ClockIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const UserIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

export default function Asistencia() {
  const [nombre, setNombre] = useState('');
  const [nota, setNota] = useState('');
  const [registros, setRegistros] = useState([]);
  const [confirmado, setConfirmado] = useState(false);
  const [marcado, setMarcado] = useState(false);
  const [error, setError] = useState('');

  const now = () => {
    const d = new Date();
    return {
      fecha: d.toLocaleDateString('es-CL', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      hora: d.toLocaleTimeString('es-CL', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
  };

  const handleRegistrar = () => {
    if (!nombre) {
      setError('Por favor selecciona tu nombre.');
      return;
    }
    if (!marcado) {
      setError('Debes marcar la casilla de asistencia.');
      return;
    }
    const { fecha, hora } = now();
    const yaRegistrado = registros.find(
      (r) => r.nombre === nombre && r.fecha === fecha
    );
    if (yaRegistrado) {
      setError('Este trabajador ya registró asistencia hoy.');
      return;
    }
    setRegistros((prev) => [{ nombre, nota, fecha, hora }, ...prev]);
    setConfirmado(true);
    setError('');
    setTimeout(() => {
      setNombre('');
      setNota('');
      setMarcado(false);
      setConfirmado(false);
    }, 3000);
  };

  const { fecha: fechaHoy } = now();

  return (
    <div
      style={{
        minHeight: '100vh',
        background:
          'linear-gradient(135deg, #0f1117 0%, #1a1d2e 50%, #0f1117 100%)',
        fontFamily: "'Georgia', 'Times New Roman', serif",
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '40px 20px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decoration */}
      <div
        style={{
          position: 'fixed',
          top: '-200px',
          right: '-200px',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'fixed',
          bottom: '-150px',
          left: '-150px',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(16,185,129,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '40px', zIndex: 1 }}>
        <div
          style={{
            display: 'inline-block',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            borderRadius: '12px',
            padding: '10px 18px',
            marginBottom: '16px',
            fontSize: '11px',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            color: '#e0e7ff',
            fontFamily: "'Arial', sans-serif",
            fontWeight: '600',
          }}
        >
          Control de Asistencia
        </div>
        <h1
          style={{
            fontSize: 'clamp(28px, 5vw, 42px)',
            fontWeight: '700',
            color: '#f1f5f9',
            margin: '0 0 8px',
            letterSpacing: '-1px',
            lineHeight: 1.1,
          }}
        >
          Registro de Entrada
        </h1>
        <p
          style={{
            color: '#94a3b8',
            fontSize: '14px',
            margin: 0,
            fontFamily: "'Arial', sans-serif",
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
          }}
        >
          <ClockIcon /> {fechaHoy}
        </p>
      </div>

      {/* Card */}
      <div
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '24px',
          padding: '40px',
          width: '100%',
          maxWidth: '480px',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 25px 50px rgba(0,0,0,0.4)',
          zIndex: 1,
        }}
      >
        {confirmado ? (
          <div
            style={{
              textAlign: 'center',
              animation: 'fadeIn 0.4s ease',
              padding: '20px 0',
            }}
          >
            <div
              style={{
                width: '72px',
                height: '72px',
                background: 'linear-gradient(135deg, #10b981, #059669)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
                boxShadow: '0 0 30px rgba(16,185,129,0.4)',
              }}
            >
              <CheckIcon />
            </div>
            <h2
              style={{ color: '#f1f5f9', margin: '0 0 8px', fontSize: '22px' }}
            >
              ¡Asistencia registrada!
            </h2>
            <p
              style={{
                color: '#94a3b8',
                margin: 0,
                fontFamily: "'Arial', sans-serif",
                fontSize: '14px',
              }}
            >
              Bienvenido/a,{' '}
              <strong style={{ color: '#a5b4fc' }}>
                {registros[0]?.nombre}
              </strong>
            </p>
          </div>
        ) : (
          <>
            {/* Nombre */}
            <div style={{ marginBottom: '24px' }}>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#cbd5e1',
                  fontSize: '13px',
                  fontFamily: "'Arial', sans-serif",
                  fontWeight: '600',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  marginBottom: '10px',
                }}
              >
                <UserIcon /> Tu nombre
              </label>
              <select
                value={nombre}
                onChange={(e) => {
                  setNombre(e.target.value);
                  setError('');
                }}
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  background: 'rgba(255,255,255,0.06)',
                  border: `1px solid ${
                    error && !nombre
                      ? 'rgba(239,68,68,0.5)'
                      : 'rgba(255,255,255,0.12)'
                  }`,
                  borderRadius: '12px',
                  color: nombre ? '#f1f5f9' : '#64748b',
                  fontSize: '15px',
                  fontFamily: "'Georgia', serif",
                  outline: 'none',
                  cursor: 'pointer',
                  appearance: 'none',
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 14px center',
                  paddingRight: '44px',
                  boxSizing: 'border-box',
                }}
              >
                <option value="">— Selecciona tu nombre —</option>
                {trabajadores.map((t) => (
                  <option
                    key={t}
                    value={t}
                    style={{ background: '#1e2235', color: '#f1f5f9' }}
                  >
                    {t}
                  </option>
                ))}
              </select>
            </div>

            {/* Nota */}
            <div style={{ marginBottom: '28px' }}>
              <label
                style={{
                  display: 'block',
                  color: '#cbd5e1',
                  fontSize: '13px',
                  fontFamily: "'Arial', sans-serif",
                  fontWeight: '600',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  marginBottom: '10px',
                }}
              >
                Comentario / nota{' '}
                <span
                  style={{
                    color: '#475569',
                    fontWeight: 400,
                    textTransform: 'none',
                    letterSpacing: 0,
                  }}
                >
                  (opcional)
                </span>
              </label>
              <textarea
                value={nota}
                onChange={(e) => setNota(e.target.value)}
                placeholder="Ej: Llegué desde otra sucursal..."
                rows={3}
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: '12px',
                  color: '#f1f5f9',
                  fontSize: '14px',
                  fontFamily: "'Georgia', serif",
                  outline: 'none',
                  resize: 'vertical',
                  boxSizing: 'border-box',
                  lineHeight: '1.5',
                }}
              />
            </div>

            {/* Checkbox */}
            <div
              onClick={() => {
                setMarcado(!marcado);
                setError('');
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                padding: '16px 18px',
                background: marcado
                  ? 'rgba(99,102,241,0.12)'
                  : 'rgba(255,255,255,0.03)',
                border: `1.5px solid ${
                  marcado
                    ? 'rgba(99,102,241,0.5)'
                    : error && !marcado
                    ? 'rgba(239,68,68,0.4)'
                    : 'rgba(255,255,255,0.1)'
                }`,
                borderRadius: '14px',
                cursor: 'pointer',
                marginBottom: '24px',
                transition: 'all 0.2s ease',
                userSelect: 'none',
              }}
            >
              <div
                style={{
                  width: '26px',
                  height: '26px',
                  flexShrink: 0,
                  borderRadius: '8px',
                  background: marcado
                    ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
                    : 'rgba(255,255,255,0.08)',
                  border: marcado
                    ? 'none'
                    : '1.5px solid rgba(255,255,255,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s ease',
                  boxShadow: marcado ? '0 0 12px rgba(99,102,241,0.4)' : 'none',
                  color: 'white',
                }}
              >
                {marcado && <CheckIcon />}
              </div>
              <span
                style={{
                  color: marcado ? '#c7d2fe' : '#94a3b8',
                  fontSize: '14px',
                  fontFamily: "'Arial', sans-serif",
                  transition: 'color 0.2s',
                  lineHeight: 1.4,
                }}
              >
                Confirmo que estoy presente y registro mi asistencia el día de
                hoy
              </span>
            </div>

            {/* Error */}
            {error && (
              <p
                style={{
                  color: '#f87171',
                  fontSize: '13px',
                  fontFamily: "'Arial', sans-serif",
                  marginBottom: '16px',
                  padding: '10px 14px',
                  background: 'rgba(239,68,68,0.08)',
                  borderRadius: '8px',
                  border: '1px solid rgba(239,68,68,0.2)',
                }}
              >
                ⚠ {error}
              </p>
            )}

            {/* Botón */}
            <button
              onClick={handleRegistrar}
              style={{
                width: '100%',
                padding: '16px',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                border: 'none',
                borderRadius: '12px',
                color: 'white',
                fontSize: '16px',
                fontFamily: "'Georgia', serif",
                fontWeight: '600',
                cursor: 'pointer',
                letterSpacing: '0.5px',
                transition: 'all 0.2s ease',
                boxShadow: '0 4px 20px rgba(99,102,241,0.35)',
              }}
              onMouseEnter={(e) =>
                (e.target.style.transform = 'translateY(-1px)')
              }
              onMouseLeave={(e) => (e.target.style.transform = 'translateY(0)')}
            >
              Registrar Asistencia
            </button>
          </>
        )}
      </div>

      {/* Registros del día */}
      {registros.length > 0 && (
        <div
          style={{
            width: '100%',
            maxWidth: '480px',
            marginTop: '32px',
            zIndex: 1,
          }}
        >
          <h3
            style={{
              color: '#64748b',
              fontSize: '11px',
              fontFamily: "'Arial', sans-serif",
              letterSpacing: '2px',
              textTransform: 'uppercase',
              marginBottom: '14px',
              textAlign: 'center',
            }}
          >
            Registros de hoy — {registros.length}{' '}
            {registros.length === 1 ? 'persona' : 'personas'}
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {registros.map((r, i) => (
              <div
                key={i}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: '12px',
                  padding: '14px 18px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
                >
                  <div
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: '#10b981',
                      flexShrink: 0,
                      boxShadow: '0 0 6px rgba(16,185,129,0.5)',
                    }}
                  />
                  <div>
                    <p
                      style={{
                        color: '#e2e8f0',
                        margin: 0,
                        fontSize: '14px',
                        fontFamily: "'Georgia', serif",
                      }}
                    >
                      {r.nombre}
                    </p>
                    {r.nota && (
                      <p
                        style={{
                          color: '#64748b',
                          margin: '2px 0 0',
                          fontSize: '12px',
                          fontFamily: "'Arial', sans-serif",
                        }}
                      >
                        {r.nota}
                      </p>
                    )}
                  </div>
                </div>
                <span
                  style={{
                    color: '#475569',
                    fontSize: '12px',
                    fontFamily: "'Arial', sans-serif",
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <ClockIcon /> {r.hora}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        select option { background: #1e2235 !important; }
        textarea::placeholder { color: #475569; }
        textarea:focus { border-color: rgba(99,102,241,0.4) !important; }
        select:focus { border-color: rgba(99,102,241,0.4) !important; }
      `}</style>
    </div>
  );
}
