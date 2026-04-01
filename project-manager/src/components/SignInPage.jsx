// src/components/SignInPage.jsx
export default function SignInPage({ onSignIn }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: '#0a0a0a' }}>
      <div style={{ background: '#1c1917', border: '1px solid #292524', borderRadius: '12px', padding: '32px', width: '100%', maxWidth: '380px', color: '#e7e5e4' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '24px', textAlign: 'center' }}>Sign In to PM</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <p style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <label style={{ fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', color: '#78716c' }}>Email Address</label>
            <input 
              type="email" 
              placeholder="name@company.com"
              style={{ width: '100%', padding: '8px', borderBottom: '2px solid #d6d3d1', background: '#e7e5e4', color: '#57534e', outline: 'none', borderRadius: '2px', fontFamily: 'inherit' }}
            />
          </p>
          <p style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
             <label style={{ fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', color: '#78716c' }}>Password</label>
             <input 
              type="password" 
              style={{ width: '100%', padding: '8px', borderBottom: '2px solid #d6d3d1', background: '#e7e5e4', color: '#57534e', outline: 'none', borderRadius: '2px', fontFamily: 'inherit' }}
            />
          </p>
          <button 
            onClick={onSignIn}
            style={{ marginTop: '16px', padding: '10px 24px', borderRadius: '6px', background: '#292524', color: '#fafaf9', border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontWeight: 'bold' }}
          >
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}
