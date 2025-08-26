import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-black text-neutral-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-2xl font-black">🌟 MunbakPlay</span>
            </div>
            <p className="text-neutral-gray max-w-md">
              안전하고 즐거운 아웃도어 활동을 위한 AI 기반 플랫폼입니다. 
              버디 매칭과 실시간 안전 모니터링으로 혼자서도 안심하고 즐기세요.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">서비스</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/events" className="text-neutral-gray hover:text-white transition-colors">
                  이벤트 찾기
                </Link>
              </li>
              <li>
                <Link to="/buddy" className="text-neutral-gray hover:text-white transition-colors">
                  버디 매칭
                </Link>
              </li>
              <li>
                <Link to="/community" className="text-neutral-gray hover:text-white transition-colors">
                  커뮤니티
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">고객지원</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-neutral-gray hover:text-white transition-colors">
                  자주 묻는 질문
                </a>
              </li>
              <li>
                <a href="#" className="text-neutral-gray hover:text-white transition-colors">
                  고객센터
                </a>
              </li>
              <li>
                <a href="#" className="text-neutral-gray hover:text-white transition-colors">
                  안전 가이드
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-neutral-dark-gray mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-neutral-gray text-sm">
            © 2024 MunbakPlay. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#" className="text-neutral-gray hover:text-white transition-colors text-sm">
              개인정보처리방침
            </a>
            <a href="#" className="text-neutral-gray hover:text-white transition-colors text-sm">
              이용약관
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;