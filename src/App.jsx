import './App.css';
import ChatLog from './components/ChatLog'; // Wave 02
import messages from './data/messages.json';

const App = () => {
  return (
    <div id="App">
      <header>
        <h1>Application title</h1>
      </header>
      <main>
        {/* Wave 02: Render the full chat log */}
        <ChatLog entries={messages} />
      </main>
    </div>
  );
};

export default App;
