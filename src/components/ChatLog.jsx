
import PropTypes from 'prop-types';
import ChatEntry from './ChatEntry';
import './ChatLog.css';

// Wave 03: Pass the like status and click handler to each ChatEntry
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

