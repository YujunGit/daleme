import React from 'react';
import { Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Post } from '../types';

interface PostCardProps {
  post: Post;
  onClick: () => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onClick }) => {
  const navigate = useNavigate();

  const handleUserClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    // In a real app we'd have a dedicated route /profile/:id
    // Here we pass data via query params to reuse the Profile page component for demo
    navigate(`/profile?id=${post.userId}&name=${encodeURIComponent(post.userName)}&avatar=${encodeURIComponent(post.userAvatar)}`);
  };

  return (
    <div 
      className="break-inside-avoid mb-4 bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
      onClick={onClick}
    >
      <div className="relative overflow-hidden">
        {post.images.length > 0 ? (
          <img 
            src={post.images[0]} 
            alt={post.title} 
            className="w-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            style={{ minHeight: '150px', maxHeight: '400px' }} // Varying heights handled by masonry CSS
          />
        ) : (
          <div className="w-full h-48 bg-gray-100 flex items-center justify-center text-gray-400">
            No Image
          </div>
        )}
        <div className="absolute top-2 right-2 bg-black/50 text-white text-xs px-2 py-0.5 rounded-full backdrop-blur-sm">
          {post.city}
        </div>
      </div>
      
      <div className="p-3">
        <h3 className="font-bold text-sm text-gray-900 line-clamp-2 leading-snug mb-2">
          {post.title}
        </h3>
        
        <div className="flex items-center justify-between mt-2">
          <div 
            className="flex items-center gap-1.5 overflow-hidden cursor-pointer hover:opacity-80"
            onClick={handleUserClick}
          >
            <img 
              src={post.userAvatar} 
              alt={post.userName} 
              className="w-5 h-5 rounded-full object-cover border border-gray-100" 
            />
            <span className="text-xs text-gray-500 truncate max-w-[80px]">
              {post.userName}
            </span>
          </div>
          
          <div className="flex items-center gap-1 text-gray-400">
            <Heart size={14} className="group-hover:text-red-500 transition-colors" />
            <span className="text-xs font-medium">{post.likes}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostCard;