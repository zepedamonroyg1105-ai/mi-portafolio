import React from 'react';

function App() {
  const proyectos = [
    {
      titulo: "Plataforma Web con React, Vite y Supabase",
      desc: "Aplicación interactiva con sistema de autenticación de usuarios y persistencia de datos segura utilizando Supabase como base de datos relacional.",
      tags: ["React", "Vite", "Supabase", "JavaScript"],
      githubUrl: "https://github.com/" // Aquí pondrás tu link cuando subas este proyecto a Git
    },
    {
      titulo: "Simulación de Infraestructura de Red Corporativa",
      desc: "Diseño y configuración de topologías de red avanzadas implementando protocolos de enrutamiento OSPFv3, segmentación mediante VLANs, redundancia STP y asignación dinámica por DHCP.",
      tags: ["OSPFv3", "VLANs", "STP", "Cisco"],
      githubUrl: "https://github.com/" // Aquí pondrás el link de la documentación o topología
    }
  ];

  return (
    <div style={{ backgroundColor: '#0f172a', color: '#f8fafc', minHeight: '100vh', padding: '40px 20px', fontFamily: 'sans-serif' }}>
      
      {/* Encabezado Principal */}
      <header style={{ maxWidth: '800px', margin: '0 auto 60px auto', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', color: '#38bdf8', marginBottom: '10px' }}>Gustavo Zepeda Monroy</h1>
        <p style={{ fontSize: '1.2rem', color: '#94a3b8' }}>Ingeniería Informática | Desarrollo Software & Redes</p>
      </header>

      {/* Sección Sobre Mí */}
      <section style={{ maxWidth: '800px', margin: '0 auto 40px auto', background: '#1e293b', padding: '20px', borderRadius: '8px' }}>
        <h2 style={{ color: '#38bdf8', marginTop: 0 }}>Sobre Mí</h2>
        <p style={{ lineHeight: '1.6', color: '#cbd5e1' }}>
          Estudiante de Ingeniería Informática. Me especializo en el desarrollo frontend moderno 
          y en el diseño de arquitecturas de red e infraestructura optimizadas y seguras.
        </p>
      </section>

      {/* Sección de Proyectos Conectados a Git */}
      <section style={{ maxWidth: '800px', margin: '0 auto 40px auto' }}>
        <h2 style={{ color: '#38bdf8', marginBottom: '20px' }}>Proyectos Destacados</h2>
        {proyectos.map((p, idx) => (
          <div key={idx} style={{ background: '#1e293b', padding: '20px', borderRadius: '8px', marginBottom: '20px', borderLeft: '4px solid #38bdf8' }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#f8fafc' }}>{p.titulo}</h3>
            <p style={{ color: '#cbd5e1', fontSize: '0.95rem' }}>{p.desc}</p>
            
            {/* Etiquetas técnicas */}
            <div style={{ display: 'flex', gap: '8px', marginTop: '10px', flexWrap: 'wrap', marginBottom: '15px' }}>
              {p.tags.map((t, i) => (
                <span key={i} style={{ background: '#334155', color: '#38bdf8', padding: '4px 10px', borderRadius: '4px', fontSize: '0.8rem' }}>{t}</span>
              ))}
            </div>

            {/* Enlace directo al código del proyecto */}
            <a href={p.githubUrl} target="_blank" rel="noreferrer" style={{ color: '#38bdf8', textDecoration: 'none', fontWeight: 'bold', fontSize: '0.9rem' }}>
              📂 Ver Código de este Documento/Proyecto en GitHub →
            </a>
          </div>
        ))}
      </section>

      {/* Footer de Contacto */}
      <footer style={{ maxWidth: '800px', margin: '40px auto 0 auto', textAlign: 'center', borderTop: '1px solid #334155', paddingTop: '20px' }}>
        <p style={{ color: '#94a3b8' }}>¿Interesado en mi perfil técnico? ¡Contáctame!</p>
        <p style={{ color: '#38bdf8', fontWeight: 'bold' }}>tu-correo@ejemplo.com</p>
      </footer>

    </div>
  );
}

export default App;