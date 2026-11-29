import { useRef, useEffect} from 'react';
import { ChatMessage } from './ChatMessage'
import './ChatMessages.css'

function useAutoScroll(dependencies){
  const containerRef = useRef(null);
    useEffect(() => {
      const containerElem = containerRef.current;
      if(containerElem){
        // scrollTop = how far from the Top
        // scrollHeight = total height of the scroll bar
        containerElem.scrollTop = containerElem.scrollHeight;
      }
    }, [dependencies]);
    // Dependency Array = control when userEffect runs
    return containerRef
}

function ChatMessages({ chatMessages }){  
    const chatMessagesRef = useAutoScroll([chatMessages]);
    
    return(
        <div className = "chat-messages-container" ref = {chatMessagesRef}>
          {chatMessages.length === 0 
            ? 
              <p className = "welcome-message"> 
                Welcome to the chatbot project! Send a message using the textbox below
              </p>
            :
              chatMessages.map((chatMessage) => (
                <ChatMessage 
                    key = {chatMessage.id}
                    message = {chatMessage.message} 
                    sender = {chatMessage.sender} 
                />
              ))
          }
        </div>
    );
}

export default ChatMessages; // default export