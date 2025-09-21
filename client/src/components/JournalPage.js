import React from 'react';

// --- Journal logic (copied from CopingPlans.js) ---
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
      display: 'flex',
      background: 'repeating-linear-gradient(180deg, #fff8fc 0px, #fff8fc 36px, #f6eaf6 37px, #fff8fc 38px)',
      borderRadius: '20px',
      boxShadow: '0 2px 16px #f2c1e4',
      fontFamily: '"Comic Sans MS", "Comic Sans", cursive',
      position: 'relative',
      margin: '32px auto',
      maxWidth: 760,
      minHeight: 520,
      border: '1.5px solid #e4b1c2',
    }}>
      {/* Spiral binding */}
      <div style={{
        width: 38,
        background: 'linear-gradient(180deg, #f6eaf6 0%, #fff8fc 100%)',
        borderTopLeftRadius: 20,
        borderBottomLeftRadius: 20,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 18,
        paddingBottom: 18,
        boxShadow: '2px 0 6px #f2c1e4',
      }}>
        {[...Array(13)].map((_, i) => (
          <div key={i} style={{
            width: 18,
            height: 18,
            borderRadius: '50%',
            background: 'radial-gradient(circle at 70% 30%, #e27ba0 55%, #fff 100%)',
            margin: '7px 0',
            boxShadow: '0 1px 2px #e4b1c2',
            border: '2.5px solid #fff',
          }} />
        ))}
      </div>
      {/* Notebook page */}
      <div style={{
        flex: 1,
        padding: '28px 32px 28px 24px',
        borderTopRightRadius: 20,
        borderBottomRightRadius: 20,
        background: 'none',
        minHeight: 520,
      }}>
        <h1 style={{textAlign: 'center', color: '#e27ba0', fontSize: '2.2rem', marginBottom: 24, letterSpacing: 1}}>
          <span role="img" aria-label="diary">📔</span> My Cute Diary
        </h1>
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Dear Diary... Today I feel... 💭"
          rows={4}
          style={{
            width: '100%',
            padding: '18px',
            marginBottom: '16px',
            borderRadius: '14px',
            border: '2px solid #e27ba0',
            fontSize: '1.1rem',
            background: '#fff8fc',
            resize: 'vertical',
          }}
        />
        <button
          onClick={handleAdd}
          style={{
            padding: '10px 28px',
            background: '#e27ba0',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontWeight: 700,
            fontSize: '1.08rem',
            cursor: 'pointer',
            boxShadow: '0 1px 4px #f2c1e4',
            marginBottom: 20,
          }}
        >
          Add Entry
        </button>
        <div style={{maxHeight: 350, overflowY: 'auto'}}>
          {entries.length === 0 && <div style={{color: '#888'}}>No diary entries yet.</div>}
          {entries.map((entry, idx) => (
            <div key={idx} style={{
              background: '#fff8fc',
              borderRadius: 12,
              boxShadow: '0 1px 4px #f2c1e4',
              padding: '14px 16px',
              marginBottom: 14,
              display: 'flex',
              alignItems: 'flex-start',
              gap: 12,
              position: 'relative',
            }}>
              <span style={{fontSize: '2rem'}}>{getSticker(idx)}</span>
              <div style={{flex: 1}}>
                <div style={{fontWeight: 600, color: '#e27ba0', marginBottom: 4}}>
                  {new Date(entry.ts).toLocaleDateString()} {new Date(entry.ts).toLocaleTimeString()}
                </div>
                <div style={{fontSize: '1.07rem'}}>{entry.text}</div>
              </div>
              <button
                onClick={() => handleDelete(idx)}
                style={{background: 'none', border: 'none', color: '#e27ba0', fontWeight: 700, cursor: 'pointer', fontSize: '1.1rem', position: 'absolute', top: 8, right: 12}}
                title="Delete entry"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default function JournalPage() {
  // For pagination, we'll show 6 entries per spread (3 per page)
  const [page, setPage] = React.useState(0);
  const [text, setText] = React.useState('');
  const [allEntries, setAllEntries] = React.useState(() => getJournal());
  const ENTRIES_PER_PAGE = 3;
  const ENTRIES_PER_SPREAD = 6;
  const maxPage = Math.max(0, Math.ceil(allEntries.length / ENTRIES_PER_SPREAD) - 1);
  const spreadEntries = allEntries.slice(page * ENTRIES_PER_SPREAD, (page + 1) * ENTRIES_PER_SPREAD);

  // Split entries into left/right
  const leftEntries = spreadEntries.slice(0, ENTRIES_PER_PAGE);
  const rightEntries = spreadEntries.slice(ENTRIES_PER_PAGE, ENTRIES_PER_SPREAD);

  // Add Entry logic
  function handleAdd() {
    if (text.trim()) {
      const updated = [{ text: text.trim(), ts: Date.now() }, ...allEntries];
      saveJournal(updated);
      setAllEntries(updated);
      setText('');
    }
  }

  // Wood table background from Unsplash (royalty-free seamless wood texture)
  // Example: https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?fit=crop&w=1200&q=80
  return (
    <div style={{
      minHeight: '100vh',
      width: '100vw',
      backgroundImage: 'url(/wood-desk-bg.jpg)', // User-provided wood desk background
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflowX: 'auto',
      position: 'relative',
    }}>
      {/* Cute pen with face beside diary */}
      <img
        src="https://pngimg.com/d/pen_PNG7433.png"
        alt="Cute pen with face"
        style={{
          position: 'absolute',
          right: '11vw',
          top: '58%',
          width: 110,
          height: 'auto',
          transform: 'rotate(-18deg)',
          zIndex: 2,
          filter: 'drop-shadow(0 6px 18px #b98c5c88)',
          pointerEvents: 'none',
          userSelect: 'none',
        }}
        draggable={false}
      />
      {/* Open diary spread */}
      <div style={{
        display: 'flex',
        flexDirection: 'row',
        boxShadow: '0 32px 80px 0 #b98c5cbb',
        borderRadius: 40,
        background: 'none',
        margin: '48px 0',
        position: 'relative',
        minWidth: 1300,
        maxWidth: 1400,
        minHeight: 800,
        zIndex: 3,
      }}>
        {/* Left Page */}
        <div style={{
          width: 600,
          minHeight: 800,
          background: 'repeating-linear-gradient(180deg, #fff8fc 0px, #fff8fc 36px, #f6eaf6 37px, #fff8fc 38px)',
          borderTopLeftRadius: 32,
          borderBottomLeftRadius: 32,
          borderRight: '3px solid #e4b1c2',
          boxShadow: '2px 0 8px #f2c1e4',
          position: 'relative',
          padding: '38px 38px 38px 54px',
          display: 'flex',
          flexDirection: 'column',
        }}>
          <h1 style={{textAlign: 'center', color: '#e27ba0', fontSize: '2.6rem', marginBottom: 24, letterSpacing: 1}}>
            <span role="img" aria-label="diary">📔</span> My Cute Diary
          </h1>
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Dear Diary... Today I feel... 💭"
            rows={5}
            style={{
              width: '100%',
              padding: '22px',
              marginBottom: '18px',
              borderRadius: '16px',
              border: '2.5px solid #e27ba0',
              fontSize: '1.18rem',
              background: '#fff8fc',
              resize: 'vertical',
              boxShadow: '0 2px 8px #f2c1e4',
              fontFamily: 'inherit',
            }}
          />
          <button
            onClick={handleAdd}
            style={{
              padding: '12px 36px',
              background: '#e27ba0',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontWeight: 700,
              fontSize: '1.16rem',
              cursor: 'pointer',
              boxShadow: '0 2px 8px #f2c1e4',
              marginBottom: 26,
              marginLeft: 'auto',
              marginRight: 'auto',
              display: 'block',
            }}
          >
            Add Entry
          </button>
          {leftEntries.length === 0 && <div style={{color: '#bbb', marginTop: 40, textAlign: 'center'}}>No diary entries yet.</div>}
          {leftEntries.map((entry, idx) => (
            <div key={idx} style={{
              background: '#fff8fc',
              borderRadius: 14,
              boxShadow: '0 1px 4px #f2c1e4',
              padding: '18px 20px',
              marginBottom: 22,
              display: 'flex',
              alignItems: 'flex-start',
              gap: 16,
              position: 'relative',
              wordBreak: 'break-word',
              overflowWrap: 'anywhere',
            }}>
              <span style={{fontSize: '2.3rem'}}>{['🌸','💖','🦄','🍭','🌈','✨','🐻','🎀','🧸','🍓','🌼','🥰'][(page * ENTRIES_PER_SPREAD + idx) % 12]}</span>
              <div style={{flex: 1}}>
                <div style={{fontWeight: 600, color: '#e27ba0', marginBottom: 4}}>
                  {new Date(entry.ts).toLocaleDateString()} {new Date(entry.ts).toLocaleTimeString()}
                </div>
                <div style={{fontSize: '1.13rem', wordBreak: 'break-word', overflowWrap: 'anywhere'}}>{entry.text}</div>
              </div>
              <button
                onClick={() => {
                  const updated = allEntries.filter((_, i) => i !== (page * ENTRIES_PER_SPREAD + idx));
                  saveJournal(updated);
                  setAllEntries(updated);
                }}
                title="Delete entry"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#e27ba0',
                  fontSize: '1.5rem',
                  cursor: 'pointer',
                  position: 'absolute',
                  top: 12,
                  right: 14,
                  padding: 0,
                  lineHeight: 1,
                  transition: 'color 0.2s',
                }}
                aria-label="Delete entry"
              >
                🗑️
              </button>
            </div>
          ))}
        </div>
        {/* Spine */}
        <div style={{width: 24, background: 'linear-gradient(180deg, #e4b1c2 0%, #fff8fc 100%)', boxShadow: '0 0 12px #e4b1c2', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
          {[...Array(13)].map((_, i) => (
            <div key={i} style={{width: 10, height: 10, borderRadius: '50%', background: 'radial-gradient(circle at 70% 30%, #e27ba0 55%, #fff 100%)', margin: '10px 0', boxShadow: '0 1px 2px #e4b1c2', border: '2px solid #fff'}} />
          ))}
        </div>
        {/* Right Page */}
        <div style={{
          width: 600,
          minHeight: 800,
          background: 'repeating-linear-gradient(180deg, #fff8fc 0px, #fff8fc 36px, #f6eaf6 37px, #fff8fc 38px)',
          borderTopRightRadius: 40,
          borderBottomRightRadius: 40,
          borderLeft: '3px solid #e4b1c2',
          boxShadow: '-2px 0 8px #f2c1e4',
          position: 'relative',
          padding: '38px 54px 38px 38px',
          display: 'flex',
          flexDirection: 'column',
        }}>
          {rightEntries.length === 0 && <div style={{color: '#bbb', marginTop: 40, textAlign: 'center'}}>No diary entries yet.</div>}
          {rightEntries.map((entry, idx) => (
            <div key={idx} style={{
              background: '#fff8fc',
              borderRadius: 14,
              boxShadow: '0 1px 4px #f2c1e4',
              padding: '18px 20px',
              marginBottom: 22,
              display: 'flex',
              alignItems: 'flex-start',
              gap: 16,
              position: 'relative',
            }}>
              <span style={{fontSize: '2.3rem'}}>{['🌸','💖','🦄','🍭','🌈','✨','🐻','🎀','🧸','🍓','🌼','🥰'][(page * ENTRIES_PER_SPREAD + ENTRIES_PER_PAGE + idx) % 12]}</span>
              <div style={{flex: 1}}>
                <div style={{fontWeight: 600, color: '#e27ba0', marginBottom: 4}}>
                  {new Date(entry.ts).toLocaleDateString()} {new Date(entry.ts).toLocaleTimeString()}
                </div>
                <div style={{fontSize: '1.13rem'}}>{entry.text}</div>
              </div>
            </div>
          ))}
        </div>
        {/* Page turn arrows */}
        <button
          onClick={() => setPage(p => Math.max(0, p - 1))}
          disabled={page === 0}
          style={{
            position: 'absolute',
            left: -56,
            top: '50%',
            transform: 'translateY(-50%)',
            background: '#fff8fc',
            border: '2px solid #e27ba0',
            borderRadius: '50%',
            width: 48,
            height: 48,
            fontSize: 28,
            color: '#e27ba0',
            boxShadow: '0 2px 8px #f2c1e4',
            cursor: page === 0 ? 'not-allowed' : 'pointer',
            zIndex: 2,
            transition: 'background 0.2s',
          }}
        >
          ◀
        </button>
        <button
          onClick={() => setPage(p => Math.min(maxPage, p + 1))}
          disabled={page === maxPage}
          style={{
            position: 'absolute',
            right: -56,
            top: '50%',
            transform: 'translateY(-50%)',
            background: '#fff8fc',
            border: '2px solid #e27ba0',
            borderRadius: '50%',
            width: 48,
            height: 48,
            fontSize: 28,
            color: '#e27ba0',
            boxShadow: '0 2px 8px #f2c1e4',
            cursor: page === maxPage ? 'not-allowed' : 'pointer',
            zIndex: 2,
            transition: 'background 0.2s',
          }}
        >
          ▶
        </button>
      </div>
    </div>
  );
}
