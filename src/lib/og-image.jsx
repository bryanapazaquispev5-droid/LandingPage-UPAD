import { ImageResponse } from 'next/og';

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
};

export function createSocialPreviewImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #eff6ff 0%, #f0f7ff 55%, #e0e7ff 100%)',
          color: '#0f172a',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
            <div
              style={{
                width: '68px',
                height: '68px',
                borderRadius: '20px',
                background: 'linear-gradient(135deg, #2563eb, #0ea5e9)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                fontSize: '38px',
                fontWeight: 800,
              }}
            >
              U
            </div>
            <div style={{ display: 'flex', fontSize: '38px', fontWeight: 800 }}>
              <span style={{ color: '#2563eb' }}>U</span>
              <span style={{ color: '#334155' }}>-PAD</span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              borderRadius: '999px',
              backgroundColor: '#fef3c7',
              border: '2px solid #fcd34d',
              color: '#b45309',
              fontSize: '21px',
              fontWeight: 700,
              padding: '10px 24px',
            }}
          >
            App móvil Android · Niños con TEA (4 a 12 años)
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '1000px' }}>
          <div
            style={{
              fontSize: '56px',
              fontWeight: 800,
              lineHeight: 1.12,
              color: '#0f172a',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span>
              <span style={{ color: '#2563eb' }}>Autonomía</span> para ellos,
            </span>
            <span>
              <span style={{ color: '#2563eb' }}>tranquilidad</span> para ti
            </span>
          </div>
          <div
            style={{
              fontSize: '26px',
              lineHeight: 1.4,
              color: '#475569',
              display: 'flex',
            }}
          >
            Agendas visuales por turnos con pictogramas, registro emocional, soporte offline y sincronización tutor-hijo en tiempo real.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '2px solid #dbeafe',
            paddingTop: '24px',
            fontSize: '21px',
            color: '#475569',
            fontWeight: 700,
          }}
        >
          <div style={{ display: 'flex', gap: '24px' }}>
            <span style={{ color: '#2563eb' }}>Rutinas por turnos</span>
            <span>·</span>
            <span style={{ color: '#059669' }}>Registro emocional</span>
            <span>·</span>
            <span style={{ color: '#7c3aed' }}>GPS con consentimiento</span>
          </div>
          <span style={{ color: '#64748b' }}>Quantic Inc. · Arequipa, Perú</span>
        </div>
      </div>
    ),
    OG_IMAGE_SIZE,
  );
}
