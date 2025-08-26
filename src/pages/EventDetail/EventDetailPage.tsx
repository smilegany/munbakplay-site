import React from 'react';

const EventDetailPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-card shadow-card overflow-hidden">
        <div className="w-full h-64 bg-gradient-to-r from-primary-yellow to-primary-bright-yellow flex items-center justify-center">
          <span className="text-8xl">🏃‍♀️</span>
        </div>
        
        <div className="p-8">
          <h1 className="text-3xl font-bold text-black mb-4">
            한강 러닝 클럽
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h2 className="text-xl font-semibold mb-4">이벤트 정보</h2>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <span>📅</span>
                  <span>2024년 9월 1일 (일)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span>⏰</span>
                  <span>오전 7:00 - 9:00</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span>📍</span>
                  <span>반포한강공원</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span>👥</span>
                  <span>최대 30명</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span>💰</span>
                  <span className="text-primary-yellow font-bold">무료</span>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-xl font-semibold mb-4">참여자 현황</h2>
              <div className="bg-neutral-light-gray rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span>현재 참가자</span>
                  <span className="font-bold">24/30명</span>
                </div>
                <div className="w-full bg-neutral-gray rounded-full h-2">
                  <div className="bg-primary-yellow h-2 rounded-full" style={{ width: '80%' }}></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">이벤트 설명</h2>
            <div className="prose max-w-none">
              <p className="text-neutral-dark-gray leading-relaxed">
                매주 일요일 아침, 한강에서 함께 달려요! 초보자부터 고수까지 누구나 환영입니다. 
                아름다운 한강을 바라보며 상쾌한 아침 러닝을 즐기고, 새로운 러닝 메이트들과 만나보세요.
              </p>
              <p className="text-neutral-dark-gray leading-relaxed mt-4">
                🏃‍♂️ 코스: 반포한강공원 → 잠원한강공원 (왕복 약 5km)<br />
                👕 준비물: 운동복, 운동화, 물병<br />
                🌡️ 우천 시: 실내 운동 센터에서 트레드밀 러닝
              </p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="btn-primary text-lg flex-1">
              참여 신청하기
            </button>
            <button className="btn-secondary text-lg">
              관심 목록에 추가
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetailPage;