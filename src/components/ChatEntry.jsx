
import PropTypes from 'prop-types';
import TimeStamp from './TimeStamp';
import './ChatEntry.css';

// Wave 03: Display the heart based on the liked prop
// Optional: Support local and remote messages
const ChatEntry = ({
  sender,
  body,
  timeStamp,
  liked,
  onToggleLike,
  className = 'local',
}) => {
  return (
    <article className={`chat-entry ${className}`}>
      <h2 className="entry-name">{sender}</h2>
      <section className="entry-bubble">
        <p>{body}</p>
        <p className="entry-time">
          <TimeStamp time={timeStamp} />
        </p>
        <button className="like" onClick={onToggleLike}>
          {liked ? '❤️' : '🤍'}
        </button>
      </section>
    </article>
  );
};

ChatEntry.propTypes = {
  sender: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
  timeStamp: PropTypes.string.isRequired,
  liked: PropTypes.bool.isRequired,
  onToggleLike: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default ChatEntry;


