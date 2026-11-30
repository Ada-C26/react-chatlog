import { useState } from 'react';
import './App.css';
import ChatLog from './components/ChatLog';
import messages from './data/messages.json';

const App = () => {
  // Wave 03: Store messages in App state
  const [entries, setEntries] = useState(messages);

  // Wave 03: Toggle the liked status of one message
  const handleToggleLike = (id) => {
    setEntries((currentEntries) =>
      currentEntries.map((entry) =>
        entry.id === id
          ? { ...entry, liked: !entry.liked }
          : entry
      )
    );
  };

  // Wave 03: Count the messages that are currently liked
  const likeCount = entries.filter((entry) => entry.liked).length;

  return (
    <div id="App">
      <header>
        <h1>Chat between Vladimir and Estragon</h1>
        <section id="heartWidget">
          {likeCount} ❤️s
        </section>
      </header>
      <main>
        {/* Wave 02: Render the full chat log */}
        {/* Wave 03: Pass state and click handler to ChatLog */}
        <ChatLog entries={entries} onToggleLike={handleToggleLike} />
      </main>
    </div>
  );
};

export default App;

