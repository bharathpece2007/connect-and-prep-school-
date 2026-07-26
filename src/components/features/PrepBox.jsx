import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, AlertCircle } from 'lucide-react';
import { aiAPI } from '../../services/api';
import { useAuth } from '../../context/useAuth';
import './FeatureStyles.css';

const getSimulatedResponse = (message, role) => {
    const lowerMsg = message.toLowerCase();
    
    if (role === 'teacher') {
        if (lowerMsg.includes('lesson') || lowerMsg.includes('plan')) {
            return `📋 **Prep Box AI - Lesson Planner**\n\nHere is a structured, custom lesson plan outline for you:\n\n* **Grade Level**: Middle/High School\n* **Duration**: 45 Minutes\n\n### 1. Learning Objectives (5 mins)\n- Students will be able to define the core concepts and identify real-world applications.\n\n### 2. Direct Instruction (15 mins)\n- Concept breakdown using interactive visual aids and relatable analogies.\n- Active Q&A check-ins to monitor comprehension.\n\n### 3. Guided Practice (15 mins)\n- Break class into pairs/small groups.\n- Complete a hands-on activity or worksheet together with teacher oversight.\n\n### 4. Assessment & Exit Ticket (10 mins)\n- Quick 2-question quiz or student summaries to assess learning before class ends.\n\nWould you like me to populate this outline for a specific topic (e.g. Newton's laws, Photosynthesis, or Quadratic Equations)?`;
        }
        if (lowerMsg.includes('quiz') || lowerMsg.includes('exam') || lowerMsg.includes('question')) {
            return `📝 **Prep Box AI - Quiz Builder**\n\nI can help you build structured and fair assessment questions. Here is a recommended quiz layout:\n\n1. **Conceptual Multiple Choice** (Assess baseline knowledge and terminology)\n2. **Short Answer Problem** (Assess critical thinking and application of principles)\n3. **Open-Ended Reflection** (Assess depth of understanding and synthesis)\n\nWhat subject and topic would you like me to generate specific quiz questions for?`;
        }
        return `🎓 **Prep Box AI (Teacher Assistant)**\n\nI am ready to help you with your educational and teaching tasks!\n\n* 📝 **Lesson Plans**: Send me any topic to get a structured 45-minute lesson structure.\n* 🏫 **Classroom Strategies**: Ask me how to handle student engagement or interactive exercises.\n* 📜 **Quizzes**: Ask me to draft quizzes, rubrics, or assignments on any subject.`;
    }

    // Default: Student role
    if (lowerMsg.includes('calculus') || lowerMsg.includes('derivative') || lowerMsg.includes('integration') || lowerMsg.includes('math')) {
        return "📚 **Prep Box AI - Math Helper**\n\nMathematics is all about patterns and problem-solving! \n\n1. **Derivatives (Calculus)**: Measures how fast a quantity changes. For instance, the derivative of position is speed.\n   - Key Rule: $d/dx(x^n) = n \\cdot x^{n-1}$\n2. **Integrals (Calculus)**: Combines small slices to find whole values (like area under a curved line).\n\nWhat specific math or calculus question can we solve step-by-step together?";
    }
    if (lowerMsg.includes('mitosis') || lowerMsg.includes('meiosis') || lowerMsg.includes('biology') || lowerMsg.includes('science')) {
        return "🧬 **Prep Box AI - Science Helper**\n\nLet's break down this scientific concept clearly!\n\n* **Mitosis**: Standard cell division for growth and tissue repair. It results in **2 identical cells** with identical DNA.\n* **Meiosis**: Specialized cell division for reproduction. It results in **4 unique cells** with half the genetic material.\n\nWould you like me to detail the phases (Prophase, Metaphase, Anaphase, Telophase)?";
    }
    if (lowerMsg.includes('french revolution') || lowerMsg.includes('history')) {
        return "🏰 **Prep Box AI - History Helper**\n\nThe French Revolution (1789-1799) is a vital piece of world history, sparked by social disparity and economic crisis:\n\n1. **Social Inequality**: The Estates System placed all financial tax burdens on commoners (Third Estate).\n2. **Economic Ruin**: Heavy war debts left France bankrupt.\n3. **Food Scarcity**: Severe crop failures led to widespread hunger.\n\nThis culminated in the storming of the Bastille on July 14, 1789. What specific part of this era would you like to study?";
    }
    if (lowerMsg.includes('kannada') || lowerMsg.includes('translate')) {
        return "🗣️ **Prep Box AI - Language Companion**\n\nHere are useful translations in Kannada:\n* \"Hello\" -> *Namaskara* (ನಮಸ್ಕಾರ)\n* \"How are you?\" -> *Hegiddeera?* (ಹೇಗಿದ್ದೀರಾ?)\n* \"Welcome to school\" -> *Shaalege swagatha* (ಶಾಲೆಗೆ ಸ್ವಾಗತ)\n\nWhat other words or sentences would you like to translate or practice?";
    }
    if (lowerMsg.includes('hello') || lowerMsg === 'hi' || lowerMsg.startsWith('hi ') || lowerMsg.includes('hey')) {
        return "👋 **Hello! I am Prep Box AI**, your interactive academic tutor.\n\nI can help you master tough concepts, prepare for exams, or tackle homework. \n\n* 🧮 Learn **Math & Science** (Calculus, Biology, Chemistry, Physics)\n* 🗺️ Create **Study Roadmaps** and revision plans\n* 🗣️ Translate **Languages**\n\nWhat topic are we studying today?";
    }
    
    return `🎓 **Prep Box AI**\n\nI am your dedicated academic study tutor. \n\nI can explain complex concepts, solve homework, write study summaries, or translate phrases. \n\nFeel free to ask me any educational question or choose one of the study suggestions below!`;
};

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

            let reply;
            const apiKey = import.meta.env.VITE_GEMINI_API_KEY || 'AIzaSyCArRqkdK21av89mZc-Z5kBclKEydOG5i4';
            
            try {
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

                const response = await fetch(
                    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            contents: contents,
                            systemInstruction: {
                                parts: [{ text: rolePrompt }]
                            },
                            generationConfig: {
                                temperature: 0.7,
                                maxOutputTokens: 1500
                            }
                        })
                    }
                );

                if (!response.ok) {
                    throw new Error('Google Gemini API request failed');
                }

                const data = await response.json();
                reply = data.candidates?.[0]?.content?.parts?.[0]?.text || getSimulatedResponse(query, user?.role || 'student');
            } catch (apiErr) {
                console.warn('Google Gemini direct API failed, using client-side fallback:', apiErr);
                reply = getSimulatedResponse(query, user?.role || 'student');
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
            setErrorMsg('An unexpected error occurred.');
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
