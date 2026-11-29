import { useState} from 'react'
import { Chatbot } from 'supersimpledev'
import LoadingSpinner from '../assets/loading-spinner.gif'
import './ChatInput.css';


export function ChatInput({ chatMessages, setChatMessages }) {
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  function saveInputText(event){
    setInputText(event.target.value);
  }

  async function sendMessage(){
    if (isLoading || inputText.trim() === ''){
      return
    }
    
    setIsLoading(true);

    // console.log(inputText);

    const newMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: 'user',
        id: crypto.randomUUID()
      }
    ];
    
    setChatMessages([
      ...newMessages,
      {
        message: 
        <img 
          src = {LoadingSpinner} 
          className = "loading-spinner"
        >
        </img>,
        sender: 'robot',
        id: crypto.randomUUID()
      }
    ]);

    setInputText('')

    const response = await Chatbot.getResponseAsync(inputText);
    // console.log(response);
    
    setChatMessages([
      ...newMessages,
      {
        message: response,
        sender: 'robot',
        id: crypto.randomUUID()
      }
    ]);

    setIsLoading(false);
  }

  function pressKeys(event){
    if (event.key === 'Enter'){
      sendMessage()
    }
    else if(event.key === 'Escape'){
      setInputText('')
    }
  }

  function clearMessages(){
    setChatMessages([])
  }
  return (
    // fragment(<></>) = group elements without creating an extra <div
    <div className = "chat-input-container">
      <input 
          placeholder = "Send a message to Chatbot" 
          size = "30" 
          onChange = {saveInputText}
          value = {inputText}
          onKeyDown = {pressKeys}
          className = "chat-input"
      />
      <button 
        onClick = {sendMessage}
        className = "send-button"
      >Send
      </button>
      <button 
        onClick = {clearMessages}
        className = "clear-button"
      >Clear
      </button>
    </div>
  );
}