
import PropTypes from 'prop-types';
import ChatEntry from './ChatEntry';
import './ChatLog.css';

// Wave 02: Render a ChatEntry for each message
// Optional: Set message alignment based on sender
const ChatLog = ({ entries, onToggleLike }) => {
  return (
    <div className="chat-log">
      {entries.map((entry) => (
        <ChatEntry
          key={entry.id}
          sender={entry.sender}
          body={entry.body}
          timeStamp={entry.timeStamp}
          liked={entry.liked}
          onToggleLike={() => onToggleLike(entry.id)}
          className={entry.sender === 'Vladimir' ? 'local' : 'remote'}
        />
      ))}
    </div>
  );
};

ChatLog.propTypes = {
  entries: PropTypes.array.isRequired,
  onToggleLike: PropTypes.func.isRequired,
};

export default ChatLog;


