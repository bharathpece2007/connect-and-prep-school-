import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, AlertCircle } from 'lucide-react';
import { aiAPI } from '../../services/api';
import { useAuth } from '../../context/useAuth';
import './FeatureStyles.css';



const PrepBox = () => {
    const { user } = useAuth();
    const [messages, setMessages] = useState([
        {
            id: 'welcome',
            sender: 'ai',
            text: 'Hello there! I am **Prep Box AI**, your personal interactive AI study tutor. 🌟\n\nI can help you understand complex topics, solve homework, write study notes, or prepare for exams. \n\n*What would you like to master today?*',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ]);
    const [inputText, setInputText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    const handleSend = async (textToSend) => {
        const query = textToSend || inputText;
        if (!query.trim() || isLoading) return;

        setErrorMsg('');
        if (!textToSend) setInputText('');

        // 1. Append User Message
        const userMsg = {
            id: Date.now().toString(),
            sender: 'user',
            text: query,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, userMsg]);
        setIsLoading(true);

        try {
            // Send history excluding the welcome message
            const historyToSend = messages
                .filter(m => m.id !== 'welcome')
                .map(m => ({ sender: m.sender, text: m.text }));

            const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';

            if (!apiKey) {
                throw new Error("Missing Gemini API Key. Please add VITE_GEMINI_API_KEY to your .env file.");
            }

            // Build content history in Google Gemini role format (user vs model)
            const contents = [
                ...historyToSend.map(m => ({
                    role: m.sender === 'user' ? 'user' : 'model',
                    parts: [{ text: m.text }]
                })),
                {
                    role: 'user',
                    parts: [{ text: query }]
                }
            ];

            const rolePrompt = user?.role === 'teacher'
                ? "You are Prep Box AI, a professional educational lesson builder and teacher assistant. Help draft lesson plans, worksheets, quizzes, or classroom advice. Keep explanations clean, encouraging, and clear."
                : "You are Prep Box AI, a friendly, encouraging academic study tutor. Help the student understand complex topics step-by-step. Solve equations, explain biology/physics/chemistry concepts, translate phrases, or give study roadmaps. Keep formatting clean and readable using standard markdown.";

            // Strictly target Gemini 3 series Flash models ONLY
            let activeModel = 'gemini-3.5-flash';
            try {
                const modelsRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
                if (modelsRes.ok) {
                    const modelsData = await modelsRes.json();
                    const availableModels = (modelsData.models || [])
                        .filter(m => m.supportedGenerationMethods?.includes('generateContent'))
                        .map(m => m.name.replace('models/', ''));

                    // Filter ONLY Gemini 3.x Flash models (exclude 1.5, 2.0, and pro)
                    const g3Flash = availableModels.filter(m => 
                        (m.includes('3.') || m.includes('3-')) && 
                        m.includes('flash') && 
                        !m.includes('pro')
                    );

                    if (g3Flash.length > 0) {
                        activeModel = g3Flash[0];
                    } else {
                        const anyG3 = availableModels.find(m => (m.includes('3.') || m.includes('3-')) && !m.includes('pro'));
                        if (anyG3) activeModel = anyG3;
                    }
                }
            } catch (listErr) {
                console.warn("Could not list models, defaulting to gemini-3.5-flash", listErr);
            }

            const reqBody = {
                contents: [
                    {
                        role: 'user',
                        parts: [{ text: `[System Context: ${rolePrompt}]` }]
                    },
                    ...contents
                ],
                generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 1500
                }
            };

            const response = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/${activeModel}:generateContent?key=${apiKey}`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(reqBody)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                const apiErrorReason = data?.error?.message || response.statusText || 'API request failed';
                throw new Error(`Gemini API Error (${response.status}): ${apiErrorReason}`);
            }

            const reply = data.candidates?.[0]?.content?.parts?.[0]?.text;

            if (!reply) {
                throw new Error("Gemini returned an empty response.");
            }

            // 2. Append AI Response
            const aiMsg = {
                id: (Date.now() + 1).toString(),
                sender: 'ai',
                text: reply,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, aiMsg]);
        } catch (err) {
            console.error('Chat error:', err);
            setErrorMsg(err.message || 'Failed to connect to Gemini API.');
        } finally {
            setIsLoading(false);
        }
    };

    const suggestions = [
        "Explain derivatives in Calculus simply",
        "Give me a revision plan for physics exam",
        "Explain difference between Mitosis & Meiosis",
        "Translate 'Welcome to our class' in Kannada"
    ];

    // Basic markdown helper for bolding (*text*) and code formatting
    const renderMessageText = (text) => {
        if (!text) return '';
        
        // Match bold **text** or *text*
        let formatted = text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>');

        // Split by lines to generate paragraphs
        return formatted.split('\n').map((line, idx) => {
            if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
                return <li key={idx} dangerouslySetInnerHTML={{ __html: line.replace(/^[-*]\s+/, '') }} />;
            }
            if (line.trim().startsWith('1. ') || line.trim().startsWith('2. ') || line.trim().startsWith('3. ') || line.trim().startsWith('4. ')) {
                return <li key={idx} style={{ listStyleType: 'decimal' }} dangerouslySetInnerHTML={{ __html: line.replace(/^\d+\.\s+/, '') }} />;
            }
            return <p key={idx} style={{ margin: '4px 0' }} dangerouslySetInnerHTML={{ __html: line }} />;
        });
    };

    return (
        <div className="feature-container">
            <div className="pb-chat-container">
                {/* Chat Header */}
                <div className="pb-chat-header">
                    <div className="pb-chat-header-info">
                        <div className="pb-chat-header-icon">
                            <Bot size={22} />
                        </div>
                        <div className="pb-chat-header-title">
                            <h3>Prep Box AI</h3>
                            <span>Active Study Assistant</span>
                        </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#a78bfa', fontWeight: '800' }}>
                        <Sparkles size={14} /> Powered by Gemini
                    </div>
                </div>

                {/* Messages Box */}
                <div className="pb-chat-messages">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`pb-message ${msg.sender}`}>
                            <div className="pb-message-avatar">
                                {msg.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
                            </div>
                            <div className="pb-message-bubble">
                                {renderMessageText(msg.text)}
                                <span style={{ display: 'block', fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', textAlign: 'right', marginTop: '6px' }}>
                                    {msg.timestamp}
                                </span>
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div className="pb-message ai">
                            <div className="pb-message-avatar">
                                <Bot size={16} />
                            </div>
                            <div className="pb-message-bubble">
                                <div className="pb-typing-indicator">
                                    <div className="pb-typing-dot"></div>
                                    <div className="pb-typing-dot"></div>
                                    <div className="pb-typing-dot"></div>
                                </div>
                            </div>
                        </div>
                    )}
                    {errorMsg && (
                        <div style={{ display: 'flex', alignSelf: 'center', alignItems: 'center', gap: '8px', background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.2)', padding: '10px 16px', borderRadius: '8px', color: '#f87171', fontSize: '0.85rem', margin: '10px 0' }}>
                            <AlertCircle size={16} />
                            {errorMsg}
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Suggestions bar */}
                <div className="pb-suggestions">
                    {suggestions.map((sug, i) => (
                        <button key={i} className="pb-suggestion-btn" onClick={() => handleSend(sug)} disabled={isLoading}>
                            {sug}
                        </button>
                    ))}
                </div>

                {/* Input Area */}
                <div className="pb-chat-input-area">
                    <input
                        type="text"
                        className="pb-input"
                        placeholder="Ask Prep Box AI a question..."
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        disabled={isLoading}
                    />
                    <button className="pb-send-btn" onClick={() => handleSend()} disabled={isLoading || !inputText.trim()}>
                        <Send size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PrepBox;
