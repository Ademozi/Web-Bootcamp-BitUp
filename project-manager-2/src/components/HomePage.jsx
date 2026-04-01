// src/components/HomePage.jsx
export default function HomePage({ onSignOut }) {
  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a', color: '#e7e5e4', display: 'flex', flexDirection: 'column' }}>
      <header style={{ borderBottom: '1px solid #292524', background: '#1c1917', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold', letterSpacing: '1px', textTransform: 'uppercase' }}>Project Manager</h1>
        <button 
          onClick={onSignOut} 
          style={{ padding: '6px 12px', borderRadius: '4px', background: '#292524', color: '#d6d3d1', border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: '12px', textTransform: 'uppercase' }}
        >
          Log Out
        </button>
      </header>
      <main style={{ flex: 1, display: 'flex', width: '100%' }}>
         <aside style={{ width: '260px', borderRight: '1px solid #292524', padding: '32px 24px' }}>
            <h2 style={{ marginBottom: '24px', fontWeight: '700', textTransform: 'uppercase', fontSize: '15px', color: '#d6d3d1', letterSpacing: '1px' }}>Your Projects</h2>
            <button style={{ padding: '8px 16px', fontSize: '13px', borderRadius: '6px', background: '#44403c', color: '#e7e5e4', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>+ Add a Project</button>
         </aside>
         <section style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
             <div style={{ textAlign: 'center' }}>
               <h2 style={{ fontSize: '24px', color: '#78716c', fontWeight: 'bold', marginBottom: '16px' }}>No Project Selected</h2>
               <p style={{ color: '#a8a29e' }}>Select a project or get started with a new one</p>
             </div>
         </section>
      </main>
    </div>
  );
}
