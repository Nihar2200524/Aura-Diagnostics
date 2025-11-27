'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

// Types
type Message = {
  id: string;
  role: 'agent' | 'user';
  content: string;
  type?: 'text' | 'image' | 'audio' | 'triage';
  data?: any;
};

type TriageLevel = 1 | 2 | 3;

type TriageResult = {
  level: TriageLevel;
  title: string;
  action: string;
  details: string;
  color: string;
};

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'agent',
      content: 'Hello. I am the Rural Diagnostic & Triage Agent. I am here to help assess your health concern. Please describe your main symptom.',
      type: 'text',
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showMultimedia, setShowMultimedia] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      type: 'text',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate Agent Processing
    setTimeout(() => {
      processResponse(userMsg.content);
    }, 1500);
  };

  const processResponse = async (userInput: string, imageBase64?: string) => {
    try {
      // Prepare history for the API (exclude the last user message which we just added)
      // We only send text messages for history to keep it simple for now
      const history = messages
        .filter(m => m.type === 'text' && m.id !== Date.now().toString()) // crude filter, better to use ID
        .map(m => ({
          role: m.role,
          content: m.content
        }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          history,
          message: userInput,
          image: imageBase64
        }),
      });

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      if (data.triage) {
        // Handle Triage Result
        const triageMsg: Message = {
          id: Date.now().toString() + 't',
          role: 'agent',
          content: 'Assessment Complete',
          type: 'triage',
          data: data.triage
        };
        setMessages(prev => [...prev, triageMsg]);
      } else {
        // Handle Normal Text Response
        const agentMsg: Message = {
          id: Date.now().toString() + '1',
          role: 'agent',
          content: data.text || 'I am having trouble connecting. Please try again.',
          type: 'text',
        };
        setMessages(prev => [...prev, agentMsg]);

        // Heuristic: If agent asks for a photo, show the button
        if (data.text?.toLowerCase().includes('photo') || data.text?.toLowerCase().includes('image') || data.text?.toLowerCase().includes('picture')) {
          setShowMultimedia(true);
        }
      }

    } catch (error) {
      console.error('Error:', error);
      const errorMsg: Message = {
        id: Date.now().toString() + 'e',
        role: 'agent',
        content: 'Sorry, I encountered an error connecting to the server. Please check your connection or API key.',
        type: 'text',
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleImageUpload = () => {
    // For this prototype, we will simulate the file selection by using a hardcoded base64 string
    // In a real app, you would use an <input type="file">

    // Placeholder base64 image (a small red dot to simulate a wound/rash)
    // This is just to prove the pipeline works without a real file picker UI for now
    const mockImage = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCAAKAAoDASIAAhEBAxEB/8QAGQAAAgMBAAAAAAAAAAAAAAAAAAYDBQcE/8QAIhAAAQUAAwEAAgMAAAAAAAAAAQACAwQFEQYhEjFBYXGB/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwAAhEDEQA/APi0UUUAf//Z";

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: 'Image Uploaded',
      type: 'image',
      data: { url: mockImage }
    };
    setMessages(prev => [...prev, userMsg]);
    setShowMultimedia(false);
    setIsTyping(true);

    // Send to API
    processResponse('I have uploaded an image of the affected area.', mockImage);
  };

  return (
    <main className="container">
      <header style={{ marginBottom: '1rem', textAlign: 'center' }}>
        <div style={{ width: 60, height: 60, background: 'var(--primary)', borderRadius: '50%', margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.5rem' }}>
          🩺
        </div>
        <h1>Rural Diagnostic Agent</h1>
        <p>AI-Powered Triage & Guidance</p>
      </header>

      <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div className="chat-container" style={{ flex: 1, overflowY: 'auto' }}>
          {messages.map((msg) => (
            <div key={msg.id} style={{ display: 'flex', flexDirection: 'column' }}>
              <div className={`chat-bubble ${msg.role}`}>
                {msg.type === 'image' ? (
                  <div>
                    <p>📷 Image Uploaded</p>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={msg.data.url} alt="Uploaded symptom" style={{ maxWidth: '100%', borderRadius: 8, marginTop: 8 }} />
                  </div>
                ) : msg.type === 'triage' ? (
                  <div style={{ borderLeft: `4px solid var(--${msg.data.color})`, paddingLeft: '1rem' }}>
                    <h3 style={{ color: `var(--${msg.data.color})` }}>{msg.data.title}</h3>
                    <p><strong>Action:</strong> {msg.data.action}</p>
                    <p>{msg.data.details}</p>
                  </div>
                ) : (
                  <p>{msg.content}</p>
                )}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="chat-bubble agent">
              <span className="typing-dot">.</span><span className="typing-dot">.</span><span className="typing-dot">.</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid #eee' }}>
          {showMultimedia && (
            <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem' }}>
              <button onClick={handleImageUpload} className="btn btn-secondary" style={{ flex: 1 }}>
                📷 Upload Photo
              </button>
              <button className="btn btn-secondary" style={{ flex: 1 }}>
                🎤 Record Audio
              </button>
            </div>
          )}
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input
              type="text"
              className="input"
              style={{ marginBottom: 0 }}
              placeholder="Describe your symptoms..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              disabled={isTyping}
            />
            <button className="btn btn-primary" onClick={handleSend} disabled={isTyping || !input.trim()}>
              Send
            </button>
          </div>
        </div>
      </div>

      <footer style={{ textAlign: 'center', fontSize: '0.8rem', color: '#888', marginTop: '1rem' }}>
        <p><strong>Disclaimer:</strong> This is a prototype for demonstration only. Not for medical use. Always seek professional help for emergencies.</p>
      </footer>
    </main>
  );
}
