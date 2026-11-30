
import PropTypes from 'prop-types';
import ChatEntry from './ChatEntry';
import './ChatLog.css';


// Wave 02: Render a ChatEntry for each message
const ChatLog = ({ entries }) => {
  return (
    <div className="chat-log">
      {entries.map((entry) => (
        <ChatEntry
          key={entry.id}
          sender={entry.sender}
          body={entry.body}
          timeStamp={entry.timeStamp}
        />
      ))}
    </div>
  );
};

ChatLog.propTypes = {
  entries: PropTypes.array.isRequired,
};

export default ChatLog;
