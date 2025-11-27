import React, { useState, useEffect } from 'react';
import PostCard from '../components/PostCard';
import { Post, Category } from '../types';
import { CATEGORIES, INITIAL_POSTS } from '../constants';
import { useCity } from '../context/CityContext';
import { useAuth } from '../context/AuthContext';
import { Search, MapPin, UserPlus } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { city } = useCity();
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [posts, setPosts] = useState<Post[]>([]);

  // Get current tab from URL, default to 'discovery'
  const currentTab = searchParams.get('tab') || 'discovery';

  useEffect(() => {
    // Load initial posts (Mocking DB fetch)
    const localPosts = localStorage.getItem('dale_me_posts');
    const parsedLocal = localPosts ? JSON.parse(localPosts) : [];
    const allPosts = [...parsedLocal, ...INITIAL_POSTS];
    
    // In a real app, API would handle filtering, but here we do it client-side
    setPosts(allPosts);
  }, []);

  const filteredPosts = posts.filter(p => {
    // 1. Filter by Tab
    if (currentTab === 'nearby') {
      if (p.city !== city) return false;
    } 
    else if (currentTab === 'following') {
      if (!user || !user.following || !user.following.includes(p.userId)) {
        return false;
      }
    }

    // 2. Filter by Category (only if category is selected, otherwise show all within the tab)
    if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
    
    return true;
  });

  return (
    <div className="pt-2 md:pt-4 px-2 md:px-0">
      
      {/* Search Bar (Mobile only) */}
      <div className="mx-2 mb-4 relative md:hidden">
        <input 
          type="text" 
          placeholder="搜索搭子、活动..." 
          className="w-full bg-white border border-gray-200 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-primary"
        />
        <Search size={16} className="absolute left-3.5 top-2.5 text-gray-400" />
      </div>

      {/* Category Filter (Hide on Following tab if desired, but usually good to keep) */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar mb-4 px-2 pb-2 sticky top-0 bg-zinc-50 z-10 py-2">
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
              selectedCategory === cat.id 
                ? 'bg-primary text-black font-bold shadow-sm' 
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Content Area */}
      {filteredPosts.length > 0 ? (
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 px-2 pb-20">
          {filteredPosts.map(post => (
            <PostCard 
              key={post.id} 
              post={post} 
              onClick={() => navigate(`/post/${post.id}`)} 
            />
          ))}
        </div>
      ) : (
        /* Empty States based on Tab */
        <div className="flex flex-col items-center justify-center py-20 text-gray-400">
           {currentTab === 'following' ? (
             <>
               <UserPlus size={48} className="mb-4 text-gray-300" />
               <p className="font-bold text-gray-600 mb-2">还没有关注任何人</p>
               <p className="text-sm text-gray-400 mb-6">去"发现"或"同城"看看，找到感兴趣的搭子吧！</p>
               <button 
                 onClick={() => navigate('/?tab=discovery')}
                 className="bg-primary text-black px-6 py-2 rounded-full font-bold text-sm"
               >
                 去发现
               </button>
             </>
           ) : currentTab === 'nearby' ? (
             <>
               <MapPin size={48} className="mb-4 text-gray-300" />
               <p className="font-bold text-gray-600 mb-2">同城 ({city}) 暂时没有活动</p>
               <p className="text-sm text-gray-400 mb-6">要不你来发布第一条同城搭子活动？</p>
               <button 
                 onClick={() => navigate('/create')}
                 className="bg-primary text-black px-6 py-2 rounded-full font-bold text-sm"
               >
                 去发布
               </button>
             </>
           ) : (
             <p>这里还空空如也，快来发一条吧！</p>
           )}
        </div>
      )}
    </div>
  );
};

export default Home;