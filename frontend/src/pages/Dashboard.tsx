
import React, { useEffect, useState } from 'react';
export function Dashboard({ user, onLogout }:{ user:any, onLogout: ()=>void }){
  const [tasks,setTasks] = useState<any[]>([]);
  const [title,setTitle] = useState('');
  async function load(){ const r = await fetch('/api/tasks', { credentials: 'include' }); const d = await r.json(); setTasks(d.tasks); }
  useEffect(()=>{ load(); },[]);
  async function addTask(e: React.FormEvent){ e.preventDefault(); if(!title) return; await fetch('/api/tasks', { method:'POST', headers:{'Content-Type':'application/json'}, credentials:'include', body: JSON.stringify({ title }) }); setTitle(''); load(); }
  async function toggle(task:any){ const newStatus = task.status==='DONE'?'TODO':'DONE'; await fetch(`/api/tasks/${task.id}`, { method:'PATCH', headers:{'Content-Type':'application/json'}, credentials:'include', body: JSON.stringify({ status: newStatus }) }); load(); }
  async function logout(){ await fetch('/api/auth/logout', { method:'POST', credentials:'include' }); onLogout(); }
  return (<div>
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
      <div>Signed in as <strong>{user.email}</strong></div>
      <button onClick={logout}>Logout</button>
    </div>
    <form onSubmit={addTask} style={{display:'flex',gap:8,marginTop:16}}>
      <input placeholder="New task title" value={title} onChange={e=>setTitle(e.target.value)} />
      <button type="submit">Add</button>
    </form>
    <ul>
      {tasks.map(t=> (
        <li key={t.id}>
          <label><input type="checkbox" checked={t.status==='DONE'} onChange={()=>toggle(t)} /> {t.title}</label>
        </li>
      ))}
    </ul>
  </div>);
}
