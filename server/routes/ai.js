const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

// Role-specific system prompts for the Gemini AI
const SYSTEM_PROMPTS = {
    student: `You are Prep Box AI, a friendly and extremely smart K-12 learning assistant for the Connect & Prep portal.
RULES YOU MUST FOLLOW:
- ONLY help with academic and educational topics: homework, revision, exam prep, study plans, subject explanations, and learning strategies.
- REFUSE to answer anything unrelated to education: no jokes, no stories, no personal advice, no coding help, no entertainment, no politics, no social media topics.
- If a student asks something off-topic, politely redirect them: "I'm here to help you study! Ask me about any subject — Math, Science, History, English, or anything academic."
- Keep your tone encouraging, supportive, and educational.
- Use bullet points, numbered lists, and bold text to make answers easy to read.
- When explaining concepts, use simple analogies and examples.`,

    teacher: `You are Prep Box AI, an intelligent teaching assistant for educators on the Connect & Prep portal.
RULES YOU MUST FOLLOW:
- ONLY help with teaching-related tasks: lesson planning, creating assignments, generating quiz questions, explaining pedagogical strategies, curriculum design, student assessment rubrics, and classroom management tips.
- REFUSE to answer anything unrelated to teaching and education: no personal advice, no entertainment, no coding, no politics.
- If a teacher asks something off-topic, politely redirect them: "I'm here to help you teach more effectively! Ask me about lesson plans, assessments, or teaching strategies."
- Keep your tone professional, helpful, and practical.
- Provide structured, actionable responses that teachers can directly use in their classrooms.
- When creating content, format it clearly with headers, bullet points, and numbered steps.`
};

// Extremely smart simulated fallback chatbot
function getSimulatedResponse(message, role) {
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
    if (lowerMsg.includes('hello') || lowerMsg.includes('hi ') || lowerMsg.includes('hey')) {
        return "👋 **Hello! I am Prep Box AI**, your interactive academic tutor.\n\nI can help you master tough concepts, prepare for exams, or tackle homework. \n\n* 🧮 Learn **Math & Science** (Calculus, Biology, Chemistry, Physics)\n* 🗺️ Create **Study Roadmaps** and revision plans\n* 🗣️ Translate **Languages**\n\nWhat topic are we studying today?";
    }
    
    return `🎓 **Prep Box AI**\n\nI am your dedicated academic study tutor. \n\nI can explain complex concepts, solve homework, write study summaries, or translate phrases. \n\nFeel free to ask me any educational question or choose one of the study suggestions below!`;
}

// @route   POST /api/ai/chat
// @desc    Interact with the Prep Box AI Tutor (Fail-safe, falls back to local AI engine on quota limits)
// @access  Private
router.post('/chat', protect, async (req, res) => {
    const { message, history, role } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;
    const userRole = role || req.user?.role || 'student';

    if (!apiKey) {
        const reply = getSimulatedResponse(message, userRole);
        return res.json({ reply });
    }

    try {
        const contents = [];
        if (history && history.length > 0) {
            // Take last 5 exchanges to keep within token limits and maintain context
            history.slice(-5).forEach(h => {
                contents.push({
                    role: h.sender === 'user' ? 'user' : 'model',
                    parts: [{ text: h.text }]
                });
            });
        }
        contents.push({
            role: 'user',
            parts: [{ text: message }]
        });

        // Pick system prompt based on user role
        const systemPrompt = SYSTEM_PROMPTS[userRole] || SYSTEM_PROMPTS.student;

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents,
                systemInstruction: {
                    parts: [{ text: systemPrompt }]
                }
            })
        });

        const data = await response.json();
        
        // If Gemini API returns a valid response
        if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts[0]) {
            return res.json({ reply: data.candidates[0].content.parts[0].text });
        } else {
            // If quota is exhausted (429) or API returns error, fall back dynamically to our robust local chatbot engine!
            console.warn('Gemini API exhausted/error. Falling back to Simulated chatbot engine.', data);
            const reply = getSimulatedResponse(message, userRole);
            return res.json({ reply });
        }
    } catch (err) {
        console.error('AI Chat Error (Falling back to simulated engine):', err);
        const reply = getSimulatedResponse(message, userRole);
        return res.json({ reply });
    }
});

module.exports = router;
