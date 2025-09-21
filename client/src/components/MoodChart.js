import React from 'react';

// moods: array of { mood, note, ts }
const moodColors = {
  sadness: '#6c63ff',
  anxiety: '#ffb347',
  anger: '#ff5c5c',
  positivity: '#3dc47e',
  neutral: '#888',
};

function getMoodLabel(mood) {
  if (!mood) return 'neutral';
  if (/sad/i.test(mood)) return 'sadness';
  if (/anxi/i.test(mood)) return 'anxiety';
  if (/angry|frustrat/i.test(mood)) return 'anger';
  if (/positiv|happy|good|great|joy/i.test(mood)) return 'positivity';
  return 'neutral';
}

const MoodChart = ({ moods }) => {
  if (!moods || moods.length < 2) return null;
  const data = moods.map((m, i) => ({
    x: i,
    y: ['sadness','anxiety','anger','neutral','positivity'].indexOf(getMoodLabel(m.mood)),
    color: moodColors[getMoodLabel(m.mood)] || '#888',
    label: m.mood
  }));
  const width = 320, height = 120, pad = 24;
  const yLabels = ['Sad','Anxious','Angry','Neutral','Positive'];
  return (
    <svg width={width} height={height} style={{background:'#f4f4fa', borderRadius:8, marginBottom:12}}>
      {/* Y axis labels */}
      {yLabels.map((l,i) => (
        <text key={l} x={2} y={pad + i*(height-pad*2)/4 + 4} fontSize={11} fill="#888">{l}</text>
      ))}
      {/* Mood dots and lines */}
      {data.slice(1).map((d,i) => (
        <line key={i}
          x1={pad + (i)*(width-pad*2)/(data.length-1)}
          y1={pad + data[i].y*(height-pad*2)/4}
          x2={pad + (i+1)*(width-pad*2)/(data.length-1)}
          y2={pad + data[i+1].y*(height-pad*2)/4}
          stroke={data[i+1].color} strokeWidth={2} />
      ))}
      {data.map((d,i) => (
        <circle key={i}
          cx={pad + i*(width-pad*2)/(data.length-1)}
          cy={pad + d.y*(height-pad*2)/4}
          r={6}
          fill={d.color}
          stroke="#fff" strokeWidth={2}
        />
      ))}
    </svg>
  );
};

export default MoodChart;
