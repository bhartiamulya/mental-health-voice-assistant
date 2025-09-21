import React, { useState } from 'react';

// This expects a prop: getPreviousConversations (function that returns an array of {summary, full, index})
// and a prop: onDelete (function to delete a conversation by index)
const PastConversations = ({ pastConversations, onDelete }) => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  if (!pastConversations || pastConversations.length === 0) {
    return <div style={{textAlign: 'center', margin: '2em 0'}}>No previous conversations found.</div>;
  }

  return (
    <div className="past-conversations-list" style={{margin: '1em 0'}}>
      <h3 style={{textAlign: 'center'}}>Past Conversations</h3>
      {pastConversations.map((conv, idx) => (
        <div key={idx} style={{border: '1px solid #eee', borderRadius: 8, margin: '1em 0', padding: '1em', background: '#f9f9f9'}}>
          <div style={{fontWeight: 600}}>
            Conversation {idx+1}
          </div>
          <div style={{margin: '0.5em 0'}}>
            {conv.summary}
          </div>
          <button onClick={() => setExpandedIndex(expandedIndex === idx ? null : idx)} style={{marginRight: 10}}>
            {expandedIndex === idx ? 'Hide Details' : 'View Details'}
          </button>
          <button onClick={() => onDelete(idx)} style={{color: 'red'}}>Delete</button>
          {expandedIndex === idx && (
            <div style={{marginTop: 10, fontSize: '0.95em', color: '#333'}}>
              {conv.full.map((msg, i) => (
                <div key={i} style={{margin: '0.3em 0'}}>
                  <span style={{fontWeight: 500}}>{msg.type === 'user' ? 'You: ' : 'Assistant: '}</span>
                  {msg.text}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default PastConversations;
