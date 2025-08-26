import React from 'react';

const BuddyPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-black mb-4">
          AI 버디 매칭 🤖
        </h1>
        <p className="text-lg text-neutral-dark-gray">
          당신에게 완벽한 운동 파트너를 AI가 찾아드립니다!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Matching Dashboard */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <h2 className="text-xl font-bold mb-4">오늘의 추천 버디</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="border border-neutral-gray rounded-lg p-4 hover:shadow-lg transition-all">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary-yellow to-primary-bright-yellow rounded-full flex items-center justify-center">
                      <span className="text-lg font-bold">👤</span>
                    </div>
                    <div>
                      <h3 className="font-semibold">러닝메이트{index + 1}</h3>
                      <p className="text-sm text-neutral-dark-gray">매칭률 95%</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>선호 활동:</span>
                      <span>러닝, 하이킹</span>
                    </div>
                    <div className="flex justify-between">
                      <span>체력 수준:</span>
                      <span>중급자</span>
                    </div>
                    <div className="flex justify-between">
                      <span>활동 지역:</span>
                      <span>강남구</span>
                    </div>
                  </div>
                  <button className="w-full btn-secondary mt-4 text-sm">
                    버디 신청
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h2 className="text-xl font-bold mb-4">나의 버디 활동</h2>
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-neutral-light-gray rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-accent-green rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">✓</span>
                    </div>
                    <div>
                      <h3 className="font-semibold">한강 러닝</h3>
                      <p className="text-sm text-neutral-dark-gray">러닝메이트{index + 1}과 함께</p>
                    </div>
                  </div>
                  <span className="text-sm text-neutral-dark-gray">2024-08-{25 - index}일</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Profile & Stats */}
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-bold mb-4">나의 프로필</h2>
            <div className="text-center mb-4">
              <div className="w-20 h-20 bg-gradient-to-r from-primary-yellow to-primary-bright-yellow rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">👤</span>
              </div>
              <h3 className="font-bold">사용자</h3>
              <p className="text-sm text-neutral-dark-gray">중급자</p>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>매칭 점수</span>
                  <span>850/1000</span>
                </div>
                <div className="w-full bg-neutral-gray rounded-full h-2">
                  <div className="bg-accent-green h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>활동 점수</span>
                  <span>720/1000</span>
                </div>
                <div className="w-full bg-neutral-gray rounded-full h-2">
                  <div className="bg-secondary-blue h-2 rounded-full" style={{ width: '72%' }}></div>
                </div>
              </div>
            </div>
            <button className="w-full btn-primary mt-4 text-sm">
              프로필 수정
            </button>
          </div>

          <div className="card">
            <h2 className="text-xl font-bold mb-4">이달의 성과</h2>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-yellow">12</div>
                <div className="text-sm text-neutral-dark-gray">버디 활동</div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-lg font-bold text-accent-green">8</div>
                  <div className="text-xs text-neutral-dark-gray">러닝</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-secondary-blue">4</div>
                  <div className="text-xs text-neutral-dark-gray">하이킹</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuddyPage;