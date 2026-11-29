import RobotProfileImage from '../assets/robot.png'
import UserProfileImage from '../assets/lenna.png'
import './ChatMessage.css'
import dayjs from 'dayjs'

// State = data that is connected to the HTML, 
// when we update this data, it will update the HTML

// Destructuring
export function ChatMessage({ message, sender }) {
//   Destructuring
//   const message = props.message;
//   const sender = props.sender;
//   const {message, sender} = props; // same as above

//   if (sender === "robot") {
//     return (
//       <div>
//           <img src = "robot.png" width = "50"/>
//           {message}
//       </div>
//     );

//   }
  // console.log(UserProfileImage);
  const time = dayjs(dayjs().valueOf()).format('h:mma');

  return (
    <div className = {sender === 'user' ? "chat-message-user" : "chat-message-robot"}>
        { sender === "robot" && (
            <img src = {RobotProfileImage} className="chat-message-profile" />
        )}
        
        <div className = "chat-message-text">
          {message}
            <div className = 'chat-message-time'>
              {time}
            </div>
        </div>

        { sender === "user" && (
            <img src = {UserProfileImage} className="chat-message-profile" />
        )}
    </div>
  );
}