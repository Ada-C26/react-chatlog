import ChatLog from './components/ChatLog';
import messages from './data/messages';
import { useState } from 'react';

import './App.css';

const App = () => {
  const [entriesData, setEntriesData] = useState(messages);

  const likesCount = (data = entriesData) => {
    let total = 0;
    for (const entry of data) {
      total += entry.liked ? 1 : 0;
    }
    return total;
  };

  const toggleLike = (id) => {
    const entries = entriesData.map((entry) => {
      if (entry.id === id) {
        return { ...entry, liked: !entry.liked };
      } else {
        return entry;
      }
    });
    setEntriesData(entries);
  };

  return (
    <div id="App">
      <header>
        <h1>Application title</h1>
      </header>
      <main>
        <h1>Welcome</h1>
        <section>
          <p>Total likes: {likesCount()} ❤️s</p>
        </section>
        <ChatLog entries={entriesData} onLikeToggle={toggleLike} />
      </main>
    </div>
  );
};

export default App;
