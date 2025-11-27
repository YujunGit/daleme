import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Settings, Share2, MapPin, MessageCircle } from 'lucide-react';

const Profile: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  // If we are viewing another user's profile (passed via query param for demo simplicity)
  // In a real app, this would be /profile/:id
  const viewUserId = searchParams.get('id');
  const isOwnProfile = !viewUserId || (user && user.id === viewUserId);

  // Mock data for other user if viewing someone else
  const displayUser = isOwnProfile ? user : {
      id: viewUserId!,
      username: searchParams.get('name') || 'User',
      avatar: searchParams.get('avatar') || `https://picsum.photos/100/100?random=${viewUserId}`,
      bio: '这个人很神秘，还没写简介',
      location: '未知城市',
      email: 'hidden',
      tags: ['搭子']
  };

  if (!isAuthenticated && !viewUserId) {
     navigate('/login');
     return null;
  }

  const handleMessage = () => {
      if (displayUser) {
        navigate(`/chat/${displayUser.id}?name=${encodeURIComponent(displayUser.username)}`);
      }
  };

  return (
    <div className="bg-white min-h-screen md:bg-transparent">
      {/* Header Image */}
      <div className="h-32 bg-gradient-to-r from-yellow-200 to-primary w-full relative">
         <div className="absolute top-4 right-4 flex gap-4 text-white">
            <Share2 size={20} className="cursor-pointer" />
            {isOwnProfile && <Settings size={20} className="cursor-pointer" />}
         </div>
      </div>

      <div className="px-4 -mt-10 mb-20">
        {/* Profile Card */}
        <div className="flex flex-col md:flex-row items-start md:items-end gap-4 mb-6">
           <img 
            src={displayUser?.avatar} 
            alt="Avatar" 
            className="w-24 h-24 rounded-full border-4 border-white shadow-md bg-white object-cover"
           />
           <div className="flex-1 mt-2 md:mb-2">
              <h1 className="text-2xl font-bold text-gray-900">{displayUser?.username}</h1>
              <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                 <span>ID: {displayUser?.id?.substring(0, 8)}</span>
                 <span className="bg-gray-100 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                    <MapPin size={10} /> {displayUser?.location}
                 </span>
              </div>
           </div>
           
           <div className="flex gap-2 w-full md:w-auto mt-4 md:mt-0">
             {isOwnProfile ? (
                 <>
                    <button className="flex-1 md:flex-none bg-gray-200 px-6 py-2 rounded-full text-sm font-medium">编辑资料</button>
                    <button className="flex-1 md:flex-none bg-gray-200 px-6 py-2 rounded-full text-sm font-medium">设置</button>
                 </>
             ) : (
                 <>
                    <button className="flex-1 md:flex-none bg-primary px-8 py-2 rounded-full text-sm font-bold text-black shadow-sm">关注</button>
                    <button 
                        onClick={handleMessage}
                        className="flex-1 md:flex-none bg-white border border-gray-300 px-6 py-2 rounded-full text-sm font-medium flex items-center justify-center gap-1"
                    >
                        <MessageCircle size={16} /> 私信
                    </button>
                 </>
             )}
           </div>
        </div>

        {/* Bio */}
        <p className="text-sm text-gray-700 mb-4 leading-relaxed">
          {displayUser?.bio || '这个人很懒，什么都没写~'}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
           <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-md">♂ 20-25岁</span>
           {displayUser?.tags?.map((tag, i) => (
             <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md">#{tag}</span>
           ))}
        </div>

        {isOwnProfile && (
             <div className="text-xs text-gray-300 mb-8 text-center">
                您的邮箱 {displayUser?.email} 已被隐藏保护
             </div>
        )}

        {/* Tabs */}
        <div className="flex border-b border-gray-100 mb-4 sticky top-14 bg-white z-10">
           <div className="flex-1 text-center py-3 text-sm font-bold border-b-2 border-primary">笔记</div>
           <div className="flex-1 text-center py-3 text-sm text-gray-400">收藏</div>
           <div className="flex-1 text-center py-3 text-sm text-gray-400">赞过</div>
        </div>

        {/* Empty State for user posts */}
        <div className="py-20 text-center text-gray-400 bg-gray-50 rounded-lg border-dashed border-2 border-gray-200">
           <p>还没有发布过内容</p>
           {isOwnProfile && (
                <button 
                    onClick={() => navigate('/create')}
                    className="mt-4 text-primary font-bold text-sm"
                >
                    去发布
                </button>
           )}
        </div>

        {isOwnProfile && (
            <button 
            onClick={() => { logout(); navigate('/login'); }}
            className="mt-10 w-full py-3 text-red-500 bg-red-50 rounded-lg text-sm"
            >
            退出登录
            </button>
        )}

      </div>
    </div>
  );
};

export default Profile;