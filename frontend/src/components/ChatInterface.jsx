import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { sendMessage, addMessage } from '../store/chatSlice';
import { setFormData } from '../store/interactionSlice';
import { Send, Bot, User } from 'lucide-react';

const ChatInterface = () => {
    const dispatch = useDispatch();
    const { messages, status } = useSelector((state) => state.chat);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        dispatch(addMessage({ role: 'user', content: input }));
        const resultAction = await dispatch(sendMessage(input));
        if (sendMessage.fulfilled.match(resultAction)) {
            const response = resultAction.payload;
            if (response.tool_data) {
                dispatch(setFormData(response.tool_data));
            }
        }
        setInput('');
    };

    return (
        <div className="glass-panel right-panel">
            <div className="chat-header">
                <Bot className="text-blue-600" />
                <div>
                    <h3>AI Assistant</h3>
                    <p className="text-xs">Log Interaction details here via chat</p>
                </div>
            </div>

            <div className="chat-messages">
                <div className="system-message">
                    Log interaction details here (e.g., "Met Dr. Smith, discussed Prodo-X efficacy, positive sentiment, shared brochure") or ask for help.
                </div>

                {messages.map((msg, idx) => (
                    <div key={idx} className={`message-row ${msg.role === 'user' ? 'user' : 'assistant'}`}>
                        <div className={`message-bubble ${msg.role === 'user' ? 'user' : 'assistant'}`}>
                            {msg.content}
                        </div>
                    </div>
                ))}
                {status === 'loading' && (
                    <div className="message-row assistant">
                        <div className="message-bubble assistant" style={{ color: '#6b7280', fontStyle: 'italic' }}>
                            Thinking...
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSend} className="chat-input-area">
                <div className="chat-input-wrapper">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Describe Interaction..."
                        className="chat-input"
                    />
                    <button
                        type="submit"
                        disabled={status === 'loading'}
                        className="send-btn"
                    >
                        <Send size={18} />
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ChatInterface;
