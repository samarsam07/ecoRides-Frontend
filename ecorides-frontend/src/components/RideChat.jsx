import React, { useState, useEffect, useRef } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import './RideChat.css';

const RideChat = ({ rideId, currentUserUsername, onBack }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const stompClientRef = useRef(null);
  const messagesEndRef = useRef(null);

  const chatTopic = `/topic/ride/${rideId}/chat`;
  const chatSendDestination = `/app/chat.sendMessage/${rideId}`;
  const chatAddUserDestination = `/app/chat.addUser/${rideId}`;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const socketFactory = () => new SockJS('http://localhost:8080/ws');

    const client = new Client({
      webSocketFactory: socketFactory,
      reconnectDelay: 5000,
      debug: (str) => { console.log('STOMP: ' + str); },
      onConnect: (frame) => {
        console.log('Connected: ' + frame);
        client.subscribe(chatTopic, (message) => {
          try {
            // 1. Add try-catch for JSON parsing
            const receivedMessage = JSON.parse(message.body);
             // 2. Basic validation of the received message structure
             if (receivedMessage && typeof receivedMessage.content !== 'undefined' && typeof receivedMessage.senderUsername !== 'undefined') {
                setMessages((prevMessages) => [...prevMessages, receivedMessage]);
             } else {
                 console.warn("Received malformed message:", message.body);
             }
          } catch (error) {
            console.error("Failed to parse incoming message:", message.body, error);
          }
        });
        // Send JOIN message (ensure backend handles username extraction securely)
        client.publish({
           destination: chatAddUserDestination,
           body: JSON.stringify({ senderUsername: currentUserUsername, type: 'JOIN' }),
         });
      },
      onStompError: (frame) => { console.error('Broker reported error: ' + frame.headers['message']); console.error('Additional details: ' + frame.body); },
      onWebSocketError: (event) => { console.error('WebSocket Error', event); },
      onDisconnect: () => { console.log("Disconnected!"); }
    });

    client.activate();
    stompClientRef.current = client;

    return () => {
      if (stompClientRef.current) {
         stompClientRef.current.deactivate();
         console.log("WebSocket client deactivated");
      }
    };
  }, [rideId, currentUserUsername, chatTopic, chatAddUserDestination]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim() && stompClientRef.current?.connected) {
      const chatMessage = {
        senderUsername: currentUserUsername,
        content: newMessage,
        type: 'CHAT', // Ensure type is always set
        rideId: rideId
      };
      stompClientRef.current.publish({
        destination: chatSendDestination,
        body: JSON.stringify(chatMessage),
      });
      setNewMessage('');
    } else {
        console.error("Cannot send message: Client not connected or message empty.");
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <button onClick={onBack} className="back-button">&larr; Back</button>
        <h2>Ride Chat (ID: {rideId})</h2>
      </div>
      <div className="messages-area">
        {/* --- MODIFIED PART --- */}
        {messages.map((msg, index) => {
           // 3. Add default values/checks before accessing properties
           const sender = msg.senderUsername || 'Unknown';
           const content = msg.content || '';
           const type = msg.type || 'CHAT'; // Default to CHAT if type is missing
           const isSent = sender === currentUserUsername;
           const isSystem = type !== 'CHAT';

           return (
             <div
               key={index} // Using index is okay for chat if messages aren't reordered/deleted
               className={`message ${isSent ? 'sent' : 'received'} ${isSystem ? 'system' : ''}`}
             >
               {/* Only show sender for received CHAT messages */}
               {!isSent && !isSystem && <span className="sender">{sender}: </span>}
               <span className="content">{content}</span>
             </div>
           );
        })}
        {/* --- END MODIFIED PART --- */}
        <div ref={messagesEndRef} />
      </div>
      <form className="message-input-form" onSubmit={handleSendMessage}>
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type your message..."
          required
        />
        <button type="submit" disabled={!stompClientRef.current?.connected}>Send</button>
      </form>
    </div>
  );
};

export default RideChat;