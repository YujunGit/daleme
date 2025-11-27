import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { ChevronLeft, Send, MoreHorizontal } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { DirectMessage } from '../types';

const ChatRoom: React.FC = () => {
  const { userId: partnerId } = useParams();
  const [searchParams] = useSearchParams();
  const partnerName = searchParams.get('name') || '用户';
  
  const navigate = useNavigate();
  const { user } = useAuth();
  const [messages, setMessages] = useState<DirectMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    // Load messages
    const loadMessages = () => {
      const stored = localStorage.getItem('dale_me_messages');
      let all: DirectMessage[] = stored ? JSON.parse(stored) : [];
      
      // If no stored messages, inject mock history for demo continuity if partner matches mock IDs
      if (all.length === 0 && (partnerId === 'u1' || partnerId === 'u2')) {
         const myId = user.id;
         all = [
           { id: 'm1', senderId: 'u1', receiverId: myId, content: '哈喽，周末爬山还有位置吗？', timestamp: Date.now() - 1000000, read: false },
           { id: 'm2', senderId: myId, receiverId: 'u1', content: '有的，加个微信聊？', timestamp: Date.now() - 900000, read: true },
           { id: 'm3', senderId: 'u1', receiverId: myId, content: '好的！', timestamp: Date.now() - 800000, read: false },
           { id: 'm4', senderId: 'u2', receiverId: myId, content: '你好，日料自助我也想去！', timestamp: Date.now() - 3600000, read: false },
         ];
      }

      const conversation = all.filter(
        m => (m.senderId === user.id && m.receiverId === partnerId) || 
             (m.senderId === partnerId && m.receiverId === user.id)
      ).sort((a, b) => a.timestamp - b.timestamp);
      
      setMessages(conversation);
    };

    loadMessages();
    const interval = setInterval(loadMessages, 3000); // Poll for new messages (mock real-time)
    return () => clearInterval(interval);
  }, [user, partnerId, navigate]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim() || !user || !partnerId) return;

    const newMessage: DirectMessage = {
      id: Date.now().toString(),
      senderId: user.id,
      receiverId: partnerId,
      content: inputText,
      timestamp: Date.now(),
      read: false
    };

    // Save to local storage
    const stored = localStorage.getItem('dale_me_messages');
    const all: DirectMessage[] = stored ? JSON.parse(stored) : [];
    
    // If we are injecting fresh mocks previously but haven't saved them, we need to make sure we don't lose them
    // For simplicity in this demo, we just append to whatever is in LS. 
    // If LS is empty, previous mocks in state won't persist unless we handle them.
    // Let's just append this new message to LS.
    const updated = [...all, newMessage];
    localStorage.setItem('dale_me_messages', JSON.stringify(updated));

    setMessages(prev => [...prev, newMessage]);
    setInputText('');

    // Mock Reply
    setTimeout(() => {
       const reply: DirectMessage = {
         id: (Date.now() + 1).toString(),
         senderId: partnerId,
         receiverId: user.id,
         content: '收到！我也觉得挺不错的。(自动回复)',
         timestamp: Date.now(),
         read: false
       };
       const currentStored = localStorage.getItem('dale_me_messages');
       const currentAll = currentStored ? JSON.parse(currentStored) : [];
       localStorage.setItem('dale_me_messages', JSON.stringify([...currentAll, reply]));
       setMessages(prev => [...prev, reply]);
    }, 2000);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 z-50 relative">
      {/* Header */}
      <div className="bg-white px-4 py-3 flex items-center justify-between border-b shrink-0">
        <button onClick={() => navigate(-1)} className="p-1 -ml-2">
          <ChevronLeft size={24} className="text-gray-700" />
        </button>
        <h1 className="font-bold text-lg">{partnerName}</h1>
        <button className="p-1">
          <MoreHorizontal size={24} className="text-gray-700" />
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
        {messages.map((msg) => {
          const isMe = msg.senderId === user?.id;
          return (
            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
               <div className={`flex max-w-[80%] gap-2 ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                  <img 
                    src={isMe ? user?.avatar : `https://picsum.photos/100/100?random=${msg.senderId}`} 
                    alt="avatar" 
                    className="w-8 h-8 rounded-full border border-gray-200 self-end"
                  />
                  <div 
                    className={`px-4 py-2 rounded-2xl text-sm leading-relaxed break-words shadow-sm ${
                      isMe 
                        ? 'bg-primary text-black rounded-br-none' 
                        : 'bg-white text-gray-800 rounded-bl-none'
                    }`}
                  >
                    {msg.content}
                  </div>
               </div>
            </div>
          );
        })}
      </div>

      {/* Input Area */}
      <div className="bg-white p-3 border-t shrink-0 mb-14 md:mb-0">
        <div className="flex items-end gap-2 bg-gray-100 rounded-3xl px-4 py-2">
          <textarea 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
                if(e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                }
            }}
            placeholder="发消息..."
            rows={1}
            className="flex-1 bg-transparent border-none outline-none text-sm py-2 resize-none max-h-24"
            style={{ minHeight: '24px' }}
          />
          <button 
            onClick={handleSend}
            disabled={!inputText.trim()}
            className={`p-2 rounded-full mb-0.5 transition-colors ${
                inputText.trim() ? 'bg-primary text-black' : 'text-gray-400 bg-transparent'
            }`}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatRoom;