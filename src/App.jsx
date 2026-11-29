import './App.css';
import ChatLog from './components/ChatLog';
import messages from './data/messages.json';
import { useState } from 'react';

const App = () => {
  const sender1 = 'Vladimir';
  const sender2 = 'Estragon';

  const [entries, setEntries] = useState(messages);
  const likedEntries = entries.filter((entry) => entry.liked);
  const totalLikes = likedEntries.length;

  const updateLike = (id) => {
    const updatedEntries = entries.map((entry) => {
      if (entry.id === id) {
        return {
          ...entry,
          liked: !entry.liked
        };
      } else {
        return entry;
      }
    });

    setEntries(updatedEntries);
  };

  return (
    <div id="App">
      <header>
        <h1 className='chat-header'>
          Chat Between
          <span className='sender1'>{sender1}</span>
          {' and '}
          <span className='sender2'>{sender2}</span>
        </h1>
        <p>{totalLikes} ❤️s</p>
      </header>
      <main>
        <ChatLog
          entries={entries}
          sender1={sender1}
          sender2={sender2}
          updateLike={updateLike}
        />
      </main>
    </div>
  );
};

export default App;
