import React, { useState, useEffect } from 'react';
import { getCopingPlans, addCopingPlan, deleteCopingPlan, getMoodLog, getReminders, addReminder, deleteReminder, getBadges, getStreak } from '../utils/userData';
import MoodChart from './MoodChart';
import MoodEntryDropdown from './MoodEntryDropdown';

const Reminders = () => {
  const [reminders, setReminders] = useState([]);
  const [newRem, setNewRem] = useState('');
  useEffect(() => {
    setReminders(getReminders());
  }, []);
  const handleAdd = () => {
    if (newRem.trim()) {
      addReminder(newRem.trim());
      setReminders(getReminders());
      setNewRem('');
    }
  };
  const handleDelete = idx => {
    deleteReminder(idx);
    setReminders(getReminders());
  };
  return (
    <div>
      <input
        type="text"
        value={newRem}
        onChange={e => setNewRem(e.target.value)}
        placeholder="Add a reminder..."
        style={{padding: 6, width: '65%', marginRight: 8}}
      />
      <button onClick={handleAdd} style={{padding: '6px 14px'}}>Add</button>
      <ul style={{padding: 0, listStyle: 'none', marginTop: 8}}>
        {reminders.length === 0 && <li style={{color: '#888'}}>No reminders yet.</li>}
        {reminders.map((rem, idx) => (
          <li key={idx} style={{margin: '4px 0', display: 'flex', alignItems: 'center'}}>
            <span style={{flex: 1}}>{rem.text}</span>
            <button onClick={() => handleDelete(idx)} style={{marginLeft: 8, color: 'red'}}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

const CopingPlans = () => {
  const [plans, setPlans] = useState([]);
  const [newPlan, setNewPlan] = useState('');
  const [moodLog, setMoodLog] = useState([]);

  useEffect(() => {
    setPlans(getCopingPlans());
    setMoodLog(getMoodLog());
  }, []);

  const handleAdd = () => {
    if (newPlan.trim()) {
      addCopingPlan(newPlan.trim());
      setPlans(getCopingPlans());
      setNewPlan('');
    }
  };

  const handleDelete = idx => {
    deleteCopingPlan(idx);
    setPlans(getCopingPlans());
  };

  return (
    <div className="card" style={{margin: '1em auto', maxWidth: 500}}>
      <GamificationSummary />
      {/* Reminders & Coping Plans Section */}
      <div style={{marginBottom: 18, maxHeight: 260, overflowY: 'auto', paddingRight: 4}}>
        <div style={{fontWeight: 600, marginBottom: 6}}>Reminders</div>
        <Reminders />
        <h2 style={{fontSize: '1.1rem', margin: '14px 0 8px 0'}}>Coping Plans</h2>
        <div style={{marginBottom: 10, display: 'flex', gap: 6}}>
          <input
            type="text"
            value={newPlan}
            onChange={e => setNewPlan(e.target.value)}
            placeholder="Add a new coping strategy..."
            style={{padding: 6, width: '65%', marginRight: 6, fontSize: '0.97rem'} }
          />
          <button onClick={handleAdd} style={{padding: '6px 14px', fontSize: '0.97rem'}}>Add</button>
        </div>
        <ul style={{padding: 0, listStyle: 'none', margin: 0}}>
          {plans.length === 0 && <li style={{color: '#888'}}>No coping plans yet.</li>}
          {plans.map((plan, idx) => (
            <li key={idx} style={{margin: '4px 0', display: 'flex', alignItems: 'center'}}>
              <span style={{flex: 1, background: '#f1f6fc', borderRadius: 10, padding: '6px 10px', fontSize: '0.97rem', boxShadow: '0 1px 4px #eaf6fb'}}> {plan}</span>
              <button onClick={() => handleDelete(idx)} style={{marginLeft: 6, color: 'red', fontSize: '0.97rem'}}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
      <div style={{margin: '16px 0 8px 0', fontWeight: 600}}>Log Your Mood</div>
      <MoodEntryDropdown setMoodLog={setMoodLog} />
      <div style={{margin: '24px 0 8px 0', fontWeight: 600}}>Mood Chart</div>
      <MoodChart moods={moodLog.slice(-15)} />
      <div style={{margin: '8px 0', fontWeight: 600}}>Mood History</div>
      <div style={{maxHeight: 120, overflowY: 'auto', background: '#f9f9f9', borderRadius: 8, padding: 8}}>
        {moodLog.length === 0 && <div style={{color: '#888'}}>No mood entries yet.</div>}
        {moodLog.slice(-15).reverse().map((entry, idx) => (
          <div key={idx} style={{margin: '2px 0'}}>
            <span style={{fontWeight: 500}}>{new Date(entry.ts).toLocaleDateString()}:</span> {entry.mood} {entry.note ? `- ${entry.note}` : ''}
          </div>
        ))}
      </div>
      {/* Journaling Section */}
      <div style={{marginTop: 28}}>
        <div
          style={{fontWeight: 600, marginBottom: 8, fontFamily: '"Comic Sans MS", "Comic Sans", cursive', color: '#e27ba0', display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', textDecoration: 'underline'}}
          onClick={() => window.open('/journal', '_blank', 'noopener,noreferrer,width=900,height=700')}
        >
          <span role="img" aria-label="diary">📔</span> My Cute Diary (Open Full Page)
        </div>
      </div>
      {/* Resources Section */}
      <div style={{marginTop: 28}}>
        <div style={{fontWeight: 600, marginBottom: 8}}>Resources</div>
        <ResourceList />
      </div>
    </div>
  );
};

const defaultResources = [
  { name: 'National Helpline (India)', info: '9152987821' },
  { name: 'Suicide Prevention Lifeline (US)', info: '988' },
  { name: 'International Helplines', info: 'https://www.opencounseling.com/suicide-hotlines' },
];

const RESOURCE_KEY = 'mhva_custom_resources';
function getCustomResources() {
  try {
    return JSON.parse(localStorage.getItem(RESOURCE_KEY)) || [];
  } catch {
    return [];
  }
}
function saveCustomResources(resources) {
  localStorage.setItem(RESOURCE_KEY, JSON.stringify(resources));
}

const ResourceList = () => {
  const [custom, setCustom] = React.useState([]);
  const [name, setName] = React.useState('');
  const [info, setInfo] = React.useState('');
  React.useEffect(() => {
    setCustom(getCustomResources());
  }, []);
  const handleAdd = () => {
    if (name.trim() && info.trim()) {
      const updated = [...custom, { name: name.trim(), info: info.trim() }];
      saveCustomResources(updated);
      setCustom(updated);
      setName(''); setInfo('');
    }
  };
  const handleDelete = idx => {
    const updated = [...custom];
    updated.splice(idx, 1);
    saveCustomResources(updated);
    setCustom(updated);
  };
  return (
    <div>
      <div style={{marginBottom: 6}}>
        {defaultResources.map((r, i) => (
          <div key={i} style={{marginBottom: 2}}>
            <span style={{fontWeight:500}}>{r.name}:</span> {r.info.startsWith('http') ? <a href={r.info} target="_blank" rel="noopener noreferrer">{r.info}</a> : r.info}
          </div>
        ))}
      </div>
      <div style={{margin:'12px 0 4px 0', fontWeight:500}}>Your Resources</div>
      <ul style={{padding:0, listStyle:'none'}}>
        {custom.length === 0 && <li style={{color:'#888'}}>No custom resources yet.</li>}
        {custom.map((r, idx) => (
          <li key={idx} style={{margin:'2px 0', display:'flex',alignItems:'center'}}>
            <span style={{flex:1}}>{r.name}: {r.info.startsWith('http') ? <a href={r.info} target="_blank" rel="noopener noreferrer">{r.info}</a> : r.info}</span>
            <button onClick={()=>handleDelete(idx)} style={{marginLeft:8, color:'red'}}>Delete</button>
          </li>
        ))}
      </ul>
      <div style={{marginTop:8}}>
        <input type="text" value={name} onChange={e=>setName(e.target.value)} placeholder="Resource Name" style={{padding:6, width:'40%',marginRight:6}} />
        <input type="text" value={info} onChange={e=>setInfo(e.target.value)} placeholder="Contact/URL" style={{padding:6, width:'40%',marginRight:6}} />
        <button onClick={handleAdd} style={{padding:'6px 14px'}}>Add</button>
      </div>
    </div>
  );
};

// --- Journal logic ---
const JOURNAL_KEY = 'mhva_journal';
function getJournal() {
  try {
    return JSON.parse(localStorage.getItem(JOURNAL_KEY)) || [];
  } catch {
    return [];
  }
}
function saveJournal(entries) {
  localStorage.setItem(JOURNAL_KEY, JSON.stringify(entries));
}

const Journal = () => {
  const [entries, setEntries] = React.useState([]);
  const [text, setText] = React.useState('');
  React.useEffect(() => {
    setEntries(getJournal());
  }, []);
  const handleAdd = () => {
    if (text.trim()) {
      const updated = [{ text: text.trim(), ts: Date.now() }, ...entries];
      saveJournal(updated);
      setEntries(updated);
      setText('');
    }
  };
  const handleDelete = idx => {
    const updated = [...entries];
    updated.splice(idx, 1);
    saveJournal(updated);
    setEntries(updated);
  };
  // Cute sticker emojis for entries
  const stickers = ['🌸','💖','🦄','🍭','🌈','✨','🐻','🎀','🧸','🍓','🌼','🥰'];
  function getSticker(idx) { return stickers[idx % stickers.length]; }
  return (
    <div style={{
      background: 'linear-gradient(135deg, #ffeaf4 0%, #e6f7ff 100%)',
      borderRadius: '20px',
      boxShadow: '0 2px 8px #f2c1e4',
      padding: '18px 16px 16px 16px',
      border: '2px dashed #e27ba0',
      fontFamily: '"Comic Sans MS", "Comic Sans", cursive',
      position: 'relative',
      marginBottom: 12,
    }}>
      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Dear Diary... Today I feel... 💭"
        rows={3}
        style={{
          width: '100%',
          padding: '14px',
          marginBottom: '10px',
          borderRadius: '12px',
          border: '1.5px solid #e27ba0',
          background: 'repeating-linear-gradient(180deg, #fff, #fff 26px, #ffeaf4 27px, #ffeaf4 28px)',
          fontFamily: 'inherit',
          fontSize: '1.1rem',
          color: '#d26ca7',
          boxShadow: '0 1px 2px #f6d1e3',
          outline: 'none',
          resize: 'vertical',
        }}
      />
      <button 
        onClick={handleAdd} 
        style={{
          padding:'8px 20px', 
          marginBottom:14, 
          background:'#ffeaf4',
          color:'#e27ba0',
          border:'2px solid #e27ba0',
          borderRadius:'16px',
          fontWeight:600,
          fontFamily:'inherit',
          fontSize:'1.1rem',
          cursor:'pointer',
          boxShadow:'0 1px 2px #f6d1e3',
          transition:'background 0.2s'
        }}
      >Save Page</button>
      <ul style={{padding:0, listStyle:'none'}}>
        {entries.length === 0 && <li style={{color:'#e27ba0',fontStyle:'italic',fontSize:'1.1rem'}}>No diary pages yet. Start writing something happy! ✨</li>}
        {entries.map((e, idx) => (
          <li key={idx} style={{
            margin:'14px 0',
            padding:'18px 18px 12px 18px',
            background:'#fff',
            borderRadius:'16px',
            boxShadow:'0 1px 6px #f6d1e3',
            border:'1.5px solid #ffeaf4',
            position:'relative',
            minHeight:'70px',
            fontFamily:'inherit',
          }}>
            <span style={{fontSize:16,color:'#c49fd0',position:'absolute',top:10,left:12}}>{getSticker(idx)}</span>
            <span style={{fontSize:12,color:'#b7b7b7',marginLeft:32}}>{new Date(e.ts).toLocaleString()}</span>
            <button onClick={()=>handleDelete(idx)} style={{position:'absolute',top:10,right:14,color:'#e27ba0',background:'none',border:'none',fontSize:18,cursor:'pointer'}} title="Delete">🗑️</button>
            <div style={{marginTop:8,whiteSpace:'pre-wrap',color:'#d26ca7',fontSize:'1.13rem',paddingLeft:32}}>{e.text}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};


const BADGE_EMOJIS = {
  'first_mood': '🌤️',
  '7_streak': '🔥',
  'first_plan': '📝',
  'first_journal': '📔',
};
const BADGE_LABELS = {
  'first_mood': 'First Mood Entry',
  '7_streak': '7-Day Streak',
  'first_plan': 'First Coping Plan',
  'first_journal': 'First Journal Entry',
};

const GamificationSummary = () => {
  const [badges, setBadges] = React.useState([]);
  const [streak, setStreak] = React.useState({ count: 0, last: null });
  React.useEffect(() => {
    setBadges(getBadges());
    setStreak(getStreak());
  }, []);
  return (
    <div style={{marginBottom: 18}}>
      <div style={{fontWeight:600, marginBottom:4}}>
        Streak: <span style={{color:'#3dc47e'}}>{streak.count}</span> day{streak.count === 1 ? '' : 's'}
      </div>
      <div style={{fontWeight:600, marginBottom:2}}>Badges:</div>
      <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
        {badges.length === 0 && <span style={{color:'#888'}}>No badges yet.</span>}
        {badges.map(b => (
          <span key={b} title={BADGE_LABELS[b]||b} style={{fontSize:22}}>{BADGE_EMOJIS[b]||'🏅'}</span>
        ))}
      </div>
    </div>
  );
};

export default CopingPlans;
