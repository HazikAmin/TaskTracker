
import React, { useState } from 'react';
export function Login({ onLogin }: { onLogin: (u:any)=>void }){
  const [email,setEmail] = useState('demo@tasktrackr.app');
  const [password,setPassword] = useState('Password123!');
  const [mode,setMode] = useState<'login'|'register'>('login');
  const [error,setError] = useState<string|null>(null);
  async function submit(e: React.FormEvent){ e.preventDefault(); setError(null);
    const res = await fetch(`/api/auth/${mode}`, { method:'POST', headers:{'Content-Type':'application/json'}, credentials:'include', body: JSON.stringify({ email, password }) });
    if (!res.ok){ setError('Authentication failed'); return; }
    const data = await res.json(); onLogin(data.user);
  }
  return (<form onSubmit={submit} style={{display:'grid',gap:8}}>
    <label>Email<input value={email} onChange={e=>setEmail(e.target.value)} type="email" required /></label>
    <label>Password<input value={password} onChange={e=>setPassword(e.target.value)} type="password" required /></label>
    {error && <div style={{color:'red'}}>{error}</div>}
    <div style={{display:'flex',gap:8}}>
      <button type="submit">{mode==='login'?'Login':'Register'}</button>
      <button type="button" onClick={()=>setMode(mode==='login'?'register':'login')}>Switch to {mode==='login'?'Register':'Login'}</button>
    </div>
  </form>);
}
