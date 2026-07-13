import { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export default function Chatbot() {
  const { language, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Initialize with welcome message when opening
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          id: 'welcome',
          sender: 'ai',
          text: t('chatbot.welcome') || "Hello! I am Prathamesh's Assistant. Ask me anything about his projects, skills, education, or contact details!",
          timestamp: new Date()
        }
      ]);
    }
  }, [isOpen, messages, t]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async (textToSend) => {
    const msgText = textToSend || input;
    if (!msgText.trim()) return;

    // Add user message
    const userMsg = {
      id: Date.now().toString(),
      sender: 'user',
      text: msgText,
      timestamp: new Date()
    };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');

    // Trigger Typing state
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      let aiText = '';
      const query = msgText.toLowerCase();

      if (language === 'mr') {
        if (query.includes('प्रथमेश') || query.includes('बदल') || query.includes('कोण')) {
          aiText = "प्रथमेश आगलावे हा कॉम्प्युटर इंजिनिअरिंग डिप्लोमाचा विद्यार्थी आणि उत्साही फुल स्टॅक डेव्हलपर आहे. त्याला व्यावहारिक, AI-आधारित ॲप्लिकेशन्स बनवायला आवडतात आणि त्याचे ध्येय फुल स्टॅक AI इंजिनिअर बनण्याचे आहे.";
        } else if (query.includes('कौशल्य') || query.includes('स्किल') || query.includes('टेक्नॉलॉजी') || query.includes('भाषा')) {
          aiText = "त्याच्या मुख्य कौशल्यांमध्ये Python, JavaScript/TypeScript, React, FastAPI, Node.js, Express, Docker आणि MongoDB चा समावेश आहे. त्याला स्केलेबल REST APIs आणि मॉडर्न वेब इंटरफेस डिझाइन करणे आवडते.";
        } else if (query.includes('प्रकल्प') || query.includes('प्रोजेक्ट') || query.includes('काम')) {
          aiText = "त्याने AI स्टडी स्टडी कम्पॅनियन, कस्टम टर्मिनल शेल आणि ऑटोमेटेड टास्क रनरसह अनेक प्रख्यात प्रकल्प बनवले आहेत. तपशीलवार माहितीसाठी कृपया 'प्रकल्प' (Projects) पृष्ठ तपासा!";
        } else if (query.includes('संपर्क') || query.includes('ईमेल') || query.includes('नोकरी') || query.includes('इंटर्नशिप')) {
          aiText = "तुम्ही प्रथमेशशी prathameshagalave38@gmail.com वर थेट ईमेलद्वारे किंवा 'संपर्क' पृष्ठावरून संपर्क साधू शकता. तो सध्या इंटर्नशिप आणि डेव्हलपरच्या नवीन संधींसाठी उपलब्ध आहे!";
        } else {
          aiText = "हा खूप चांगला प्रश्न आहे! मी सध्या प्रिव्ह्यू मोडमध्ये काम करत आहे. अधिक माहितीसाठी कृपया 'माझ्याबद्दल' किंवा 'प्रकल्प' पृष्ठे पहा, किंवा प्रथमेशला थेट prathameshagalave38@gmail.com वर लिहा.";
        }
      } else {
        // English response logic
        if (query.includes('prathamesh') || query.includes('about') || query.includes('who is') || query.includes('introduce')) {
          aiText = "Prathamesh Agalave is a Computer Engineering Diploma student and passionate Full Stack Developer. He loves building highly practical, AI-integrated web solutions and aims to pioneer in the Full Stack AI Engineering domain.";
        } else if (query.includes('skill') || query.includes('tech') || query.includes('stack') || query.includes('language') || query.includes('framework')) {
          aiText = "His core technologies include Python, JavaScript/TypeScript, React, FastAPI, Node.js, Express, Docker, and MongoDB. He is extremely proficient in designing scalable REST APIs, stateful backends, and responsive modern frontends.";
        } else if (query.includes('project') || query.includes('work') || query.includes('portfolio') || query.includes('build')) {
          aiText = "He has built highly robust projects like an AI Study Companion, a Custom Terminal Shell, and an automated background task runner. You can explore all of them on the dedicated Projects page!";
        } else if (query.includes('contact') || query.includes('email') || query.includes('hire') || query.includes('job') || query.includes('intern')) {
          aiText = "You can reach out to Prathamesh at prathameshagalave38@gmail.com or via LinkedIn. He is actively seeking internship programs and junior engineering roles! Feel free to drop a message on the Contact page.";
        } else {
          aiText = "That is a wonderful question! Since I am running in local simulation/preview mode, some advanced capabilities are restricted. However, you can find complete information on the Projects, Experience, and Contact pages, or directly email him at prathameshagalave38@gmail.com.";
        }
      }

      const aiMsg = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiText,
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1200);
  };

  const suggestions = [
    { key: 'chatbot.suggest1', text: t('chatbot.suggest1') || "Tell me about Prathamesh" },
    { key: 'chatbot.suggest2', text: t('chatbot.suggest2') || "What is his tech stack?" },
    { key: 'chatbot.suggest3', text: t('chatbot.suggest3') || "Show me his projects" },
    { key: 'chatbot.suggest4', text: t('chatbot.suggest4') || "How can I contact him?" }
  ];

  return (
    <>
      {/* Floating Action Button with Gradient Glow */}
      <motion.button
        id="chatbot-floating-button"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-gradient-to-r from-sky-500 to-indigo-600 text-slate-950 shadow-2xl hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500"
        aria-label="Ask about Prathamesh (AI Chatbot)"
      >
        <MessageSquare className="w-6 h-6 text-slate-950" />
      </motion.button>

      {/* Chat Window Container */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="chatbot-window"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed bottom-24 right-6 w-[92vw] sm:w-[400px] h-[500px] z-50 rounded-2xl border border-slate-200/10 dark:border-slate-800 bg-slate-950/95 dark:bg-slate-950/95 light:bg-white light:border-slate-300 light:text-slate-800 shadow-2xl backdrop-blur-md flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-slate-900 bg-slate-900/40 dark:bg-slate-900/40 light:bg-slate-50 light:border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-sky-500 animate-pulse" />
                <Sparkles className="w-4 h-4 text-sky-400" />
                <h3 className="text-xs font-mono font-bold tracking-wider uppercase text-slate-200 dark:text-slate-200 light:text-slate-800">
                  {t('chatbot.title') || "Ask About Prathamesh"}
                </h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-100 hover:bg-slate-900/50 rounded-lg transition-colors cursor-pointer"
                aria-label="Close Chat Window"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Message Pane */}
            <div className="flex-grow p-4 overflow-y-auto space-y-4 text-xs font-mono select-text">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-3 py-2.5 rounded-2xl ${
                      msg.sender === 'user'
                        ? 'bg-sky-500 text-slate-950 rounded-tr-none'
                        : 'bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-100 border border-slate-800/40 dark:border-slate-800/40 light:border-slate-200 text-slate-300 dark:text-slate-300 light:text-slate-700 rounded-tl-none shadow-sm'
                    }`}
                  >
                    <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  </div>
                </div>
              ))}

              {/* Typing Loader Indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-100 border border-slate-850 light:border-slate-200 text-slate-400 px-3 py-2.5 rounded-2xl rounded-tl-none flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-400" />
                    <span>Typing...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions list (Shows only if chat has minimal messages) */}
            {messages.length <= 1 && (
              <div className="p-3 bg-slate-900/20 dark:bg-slate-900/20 light:bg-slate-50 border-t border-slate-900 light:border-slate-150 space-y-1.5">
                <p className="text-[10px] font-mono font-medium text-slate-500 uppercase tracking-wider px-1">
                  Suggested Questions:
                </p>
                <div className="flex flex-col gap-1">
                  {suggestions.map((s) => (
                    <button
                      key={s.key}
                      onClick={() => handleSend(s.text)}
                      className="text-left w-full text-[10px] font-mono text-sky-400 hover:text-sky-300 bg-slate-900/40 hover:bg-slate-900/80 dark:bg-slate-900/40 dark:hover:bg-slate-900/80 light:bg-white light:border-slate-200 border border-slate-900 px-2 py-1.5 rounded-lg transition-colors cursor-pointer focus:outline-none"
                    >
                      {s.text}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Footer Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 border-t border-slate-900 light:border-slate-200 bg-slate-950/90 dark:bg-slate-950/90 light:bg-slate-50 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t('chatbot.inputPlaceholder') || "Type a message..."}
                className="flex-grow text-xs font-mono bg-slate-900 dark:bg-slate-900 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 rounded-xl px-3 py-2 text-slate-100 dark:text-slate-100 light:text-slate-800 placeholder-slate-500 focus:outline-none focus:border-sky-500/80"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="p-2 bg-sky-500 text-slate-950 hover:bg-sky-400 disabled:opacity-40 disabled:hover:bg-sky-500 rounded-xl transition-colors cursor-pointer flex items-center justify-center focus:outline-none focus:ring-1 focus:ring-sky-500"
                aria-label="Send message"
              >
                <Send className="w-3.5 h-3.5 text-slate-950" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
