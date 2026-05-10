function Chatbot({ atsScore, onComplete }) {
  const isEligible = atsScore >= 75; // 75 is the threshold
  const [messages, setMessages] = React.useState([
    { 
      role: 'ai', 
      text: isEligible 
        ? `Hello! I'm the IHAE Recruitment AI. Your profile scored an impressive ${atsScore}/100. Let's do a quick 3-question screening. First, can you briefly explain your experience with state management in React?`
        : `Oops! Based on the initial AI screening of your resume, your score is ${atsScore}/100, which is below our minimum requirement. We won't be proceeding with the technical questions.`
    }
  ]);
  const [input, setInput] = React.useState('');
  const [questionCount, setQuestionCount] = React.useState(1);
  const [isTyping, setIsTyping] = React.useState(false);

  React.useEffect(() => {
    if (!isEligible) {
      // Auto-complete with rejection after a few seconds
      setTimeout(() => onComplete('rejected'), 4000);
    }
  }, [isEligible]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response logic
    setTimeout(() => {
      let aiResponse = '';
      if (questionCount === 1) {
        aiResponse = "Great explanation. Moving on: How do you handle optimizing performance in a large-scale web application?";
        setQuestionCount(2);
      } else if (questionCount === 2) {
        aiResponse = "Solid approach. Final question: Tell me about a time you had to resolve a conflict within your development team.";
        setQuestionCount(3);
      } else {
        aiResponse = "Thank you! Your communication and technical alignment look excellent. I will forward your profile and screening results to the HR team for review.";
        setTimeout(() => {
          onComplete();
        }, 3000);
      }
      
      setMessages(prev => [...prev, { role: 'ai', text: aiResponse }]);
      setIsTyping(false);
    }, 1500);
  };

  try {
    return (
      <div className="flex flex-col h-[500px] bg-white rounded-xl border border-[var(--border-color)] overflow-hidden shadow-sm" data-name="chatbot" data-file="components/Chatbot.js">
        <div className="bg-[var(--primary-color)] text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <span className="icon-bot text-xl"></span>
            </div>
            <div>
              <h3 className="font-bold">AI Screener</h3>
              <p className="text-xs text-blue-200">Technical & Communication Assessment</p>
            </div>
          </div>
          <span className="text-xs bg-blue-800 px-2 py-1 rounded">Q{Math.min(questionCount, 3)}/3</span>
        </div>

        <div className="flex-grow p-4 overflow-y-auto bg-slate-50 space-y-4">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-2xl p-3 text-sm shadow-sm ${
                m.role === 'user' 
                  ? 'bg-[var(--accent-color)] text-white rounded-tr-none' 
                  : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'
              }`}>
                {m.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-none p-3 shadow-sm flex gap-1">
                <span className="w-2 h-2 rounded-full bg-slate-300 animate-bounce"></span>
                <span className="w-2 h-2 rounded-full bg-slate-300 animate-bounce" style={{animationDelay: '150ms'}}></span>
                <span className="w-2 h-2 rounded-full bg-slate-300 animate-bounce" style={{animationDelay: '300ms'}}></span>
              </div>
            </div>
          )}
        </div>

        <div className="p-3 bg-white border-t border-[var(--border-color)]">
          <form onSubmit={handleSend} className="flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isEligible ? "Type your answer..." : "Chat disabled"}
              className="flex-grow border border-slate-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)] disabled:bg-slate-100 disabled:cursor-not-allowed"
              disabled={isTyping || questionCount > 3 || !isEligible}
            />
            <button 
              type="submit" 
              className="w-10 h-10 rounded-full bg-[var(--accent-color)] text-white flex items-center justify-center hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isTyping || !input.trim() || questionCount > 3 || !isEligible}
            >
              <span className="icon-send text-sm"></span>
            </button>
          </form>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Chatbot error:', error);
    return null;
  }
}