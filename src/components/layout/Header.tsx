import React from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';

const Header: React.FC = () => {
  const { user } = useAuthStore();

  return (
    <header className="bg-gradient-to-r from-primary-yellow to-primary-bright-yellow shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-black text-black">
              🌟 MunbakPlay
            </span>
          </Link>
          
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-black font-medium">
                  안녕하세요, {user.displayName}님!
                </span>
                <button className="btn-secondary">
                  로그아웃
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/login" 
                  className="text-black font-medium hover:text-neutral-dark-gray transition-colors"
                >
                  로그인
                </Link>
                <Link to="/signup">
                  <button className="btn-secondary">
                    회원가입
                  </button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;