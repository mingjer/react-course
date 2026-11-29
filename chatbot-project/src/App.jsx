import { useState, useEffect } from 'react'
import { ChatInput } from './components/ChatInput' // name export 
import ChatMessages from './components/ChatMessages' // default export
import { Chatbot } from 'supersimpledev'
import dayjs from 'dayjs'
import './App.css'

function App(){
   
  useEffect(() => {
    const now = dayjs();
    Chatbot.addResponses({
      'goodbye': 'Goodbye. Have a great day!',
      'give me a unique id': function() {
        return `Sure! Here's a unique ID: ${crypto.randomUUID()}`;
      },
      'time': now.format('YYYY-MM-DD HH:mm:ss')
    });

  // [] tells useEffect to only run once. We only want to run
  // this setup code once because we only want to add these
  // extra responses once.
  }, []);
  
  // lifting the state up = share state between multiple components
  const [chatMessages, setChatMessages] = useState(
    JSON.parse(localStorage.getItem('messages'))   
      // {
      //   message: "hello chatbot", 
      //   sender: "user",
      //   id: "id1"
      // },
      // {
      //   message: "Hello! How can I help you?", 
      //   sender: "robot",
      //   id: "id2"
      // }
  , []);

  useEffect(() => {
    localStorage.setItem('messages', JSON.stringify(chatMessages))
  }, [chatMessages]);

  // const [chatMessages, setChatMessages] = arr; // Array Destructuring
  // const chatMessages = arr[0]; // the current date
  // const setChatMessages = arr[1]; // the updater function
  return(
  <div className = "app-container">
      <ChatMessages 
        chatMessages = {chatMessages}
      />
      <ChatInput 
        chatMessages = {chatMessages}
        setChatMessages = {setChatMessages}
      />
  </div>
  );
  // naming convention key the var name consistent
}

export default App
