import ChatEntry from './ChatEntry.jsx';
import './ChatLog.css';
import PropTypes from 'prop-types';


const ChatLog = ({ entries }) => {
  return (
    <section className="chat-log">
      {entries.map((entry) => {
        return (
          <ChatEntry
            key={entry.id}
            sender={entry.sender}
            body={entry.body}
            timeStamp={entry.timeStamp}
          />
        );
      })}
    </section>
  );
};

ChatLog.propTypes = {
  entries: PropTypes.array.isRequired,
};


export default ChatLog;