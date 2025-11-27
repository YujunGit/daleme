import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCity } from '../context/CityContext';
import { Category, Post } from '../types';
import { CATEGORIES } from '../constants';
import { generateTextToImage } from '../utils/imageUtils';
import { Image as ImageIcon, X } from 'lucide-react';

const CreatePost: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { city } = useCity();
  
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<string>(Category.OUTDOOR);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <h2 className="text-xl font-bold">请先登录</h2>
        <button 
          onClick={() => navigate('/login')}
          className="bg-primary px-6 py-2 rounded-full font-bold"
        >
          去登录
        </button>
      </div>
    );
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!title.trim() || !content.trim()) return;

    setIsSubmitting(true);

    let finalImage = previewUrl;

    // If no image, generate one
    if (!finalImage) {
      finalImage = generateTextToImage(title);
    }

    const newPost: Post = {
      id: Date.now().toString(),
      userId: user!.id,
      userName: user!.username,
      userAvatar: user!.avatar || 'https://picsum.photos/100/100',
      title,
      content,
      images: [finalImage!],
      tags: ['新帖'], // In real app, AI could generate these
      likes: 0,
      city: city,
      category,
      createdAt: Date.now()
    };

    // Save to local storage
    const existing = localStorage.getItem('dale_me_posts');
    const posts = existing ? JSON.parse(existing) : [];
    localStorage.setItem('dale_me_posts', JSON.stringify([newPost, ...posts]));

    // Simulate network delay
    setTimeout(() => {
        setIsSubmitting(false);
        navigate('/');
    }, 800);
  };

  return (
    <div className="max-w-2xl mx-auto p-4 bg-white min-h-screen md:min-h-0 md:rounded-xl md:shadow-sm md:mt-4 md:mb-10">
      <div className="flex justify-between items-center mb-6">
        <button onClick={() => navigate(-1)} className="text-gray-500">取消</button>
        <h1 className="font-bold text-lg">发布搭子招募</h1>
        <button 
          onClick={handleSubmit} 
          disabled={isSubmitting || !title || !content}
          className={`px-4 py-1.5 rounded-full text-sm font-bold ${
            !title || !content ? 'bg-gray-200 text-gray-400' : 'bg-primary text-black'
          }`}
        >
          {isSubmitting ? '发布中...' : '发布'}
        </button>
      </div>

      <div className="space-y-6">
        {/* Image Upload Area */}
        <div className="flex gap-4 overflow-x-auto pb-2">
          <div className="w-24 h-24 bg-gray-50 border border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center shrink-0 relative cursor-pointer hover:bg-gray-100 transition-colors">
             <input 
              type="file" 
              accept="image/*" 
              onChange={handleFileChange}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
            <ImageIcon size={24} className="text-gray-400 mb-1" />
            <span className="text-[10px] text-gray-400">添加图片</span>
          </div>

          {previewUrl && (
            <div className="w-24 h-24 rounded-lg overflow-hidden relative shrink-0">
               <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
               <button 
                onClick={() => { setPreviewUrl(null); setImageFile(null); }}
                className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-0.5"
               >
                 <X size={12} />
               </button>
            </div>
          )}
          
          {!previewUrl && (
             <div className="flex items-center justify-center p-2 text-xs text-gray-400 italic">
                (如果不上传，将自动生成文字封面)
             </div>
          )}
        </div>

        {/* Text Inputs */}
        <input
          type="text"
          placeholder="填写标题会有更多人看哦~"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="w-full text-lg font-bold placeholder-gray-400 border-none outline-none py-2 border-b border-gray-100"
        />

        <textarea
          placeholder="详细说说你想找什么样的搭子，时间地点..."
          value={content}
          onChange={e => setContent(e.target.value)}
          className="w-full h-32 resize-none placeholder-gray-400 border-none outline-none text-sm leading-relaxed"
        />

        {/* Options */}
        <div className="space-y-4 pt-4 border-t border-gray-50">
           <div className="flex items-center justify-between py-2 border-b border-gray-50">
             <span className="text-sm font-medium">参与话题/分类</span>
             <select 
               value={category} 
               onChange={e => setCategory(e.target.value)}
               className="text-sm text-gray-600 bg-transparent outline-none text-right"
             >
               {CATEGORIES.filter(c => c.id !== 'all').map(c => (
                 <option key={c.id} value={c.id}>{c.label}</option>
               ))}
             </select>
           </div>
           
           <div className="flex items-center justify-between py-2">
             <span className="text-sm font-medium">所在城市</span>
             <span className="text-sm text-gray-500">{city}</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
