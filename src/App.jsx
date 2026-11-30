import './App.css';
import { useState } from 'react';
import ChatLog from './components/ChatLog';
import messages from './data/messages.json';

const App = () => {
  const [entries, setEntries] = useState(messages);

  // Toggle the liked status of a message
  const toggleLike = (id) => {
    setEntries((previousEntries) =>
      previousEntries.map((entry) => {
        if (entry.id === id) {
          return {
            ...entry,
            liked: !entry.liked,
          };
        }

        return entry;
      })
    );
  };

  // Calculate the total number of liked messages
  const countLikes = () => {
    let count = 0;

    for (const entry of entries) {
      if (entry.liked) {
        count++;
      }
    }

    return count;
  };

  return (
    <div id="App">
      <header>
        <h1>Chat Log</h1>
        <p>{countLikes()} ❤️s</p>
      </header>
      <main>
        <ChatLog
          entries={entries}
          onLike={toggleLike}
        />
      </main>
    </div>
  );
};

export default App;