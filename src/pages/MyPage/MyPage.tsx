import React from 'react';

const MyPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-black mb-4">
          마이페이지 👤
        </h1>
        <p className="text-lg text-neutral-dark-gray">
          내 정보와 활동 내역을 확인하고 관리하세요.
        </p>
      </div>

      <div className="card">
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🏗️</div>
          <h2 className="text-2xl font-bold mb-4">곧 출시됩니다!</h2>
          <p className="text-neutral-dark-gray">
            마이페이지 기능이 준비 중입니다. 조금만 기다려주세요!
          </p>
        </div>
      </div>
    </div>
  );
};

export default MyPage;