
import React, { useEffect, useState } from 'react';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
export default function App(){
  const [user, setUser] = useState<{id:string,email:string}|null>(null);
  useEffect(()=>{ fetch('/api/me', { credentials: 'include' }).then(r=>r.ok?r.json():Promise.reject()).then(d=>setUser(d.user)).catch(()=>setUser(null)); },[]);
  return (<div style={{maxWidth:900,margin:'0 auto',padding:16}}>
    <h1>TaskTrackr</h1>
    {user ? <Dashboard user={user} onLogout={()=>setUser(null)} /> : <Login onLogin={setUser} />}
  </div>);
}
