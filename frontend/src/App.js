// frontend/src/App.js
import React, {useState} from 'react';
import Home from './home';
import Admin from './admin';
export default function App(){
  const [view, setView] = useState('home');
  return (
    <div>
      <nav style={{ padding:12, display:'flex', justifyContent:'center', gap:12 }}>
        <button onClick={()=>setView('home')}>Home</button>
        <button onClick={()=>setView('admin')}>Admin</button>
      </nav>
      {view === 'home' ? <Home/> : <Admin/>}
    </div>
  );
}
