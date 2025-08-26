import React from 'react';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-yellow to-primary-bright-yellow py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-black text-black mb-6">
            🌟 MunbakPlay
          </h1>
          <p className="text-xl md:text-2xl text-black mb-8 font-medium">
            안전하고 즐거운 아웃도어 활동 플랫폼
          </p>
          <p className="text-lg text-neutral-dark-gray mb-10 max-w-2xl mx-auto">
            AI 기반 버디 매칭과 실시간 안전 모니터링으로 
            혼자서도 안심하고 즐길 수 있는 아웃도어 경험을 제공합니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-secondary text-lg px-8 py-4">
              이벤트 찾기 🔍
            </button>
            <button className="btn-primary text-lg px-8 py-4">
              버디 매칭 👥
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-neutral-light-gray">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            핵심 기능
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card card-hover text-center">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold mb-3">이벤트 플랫폼</h3>
              <p className="text-neutral-dark-gray">
                달리기, 하이킹, 사이클링 등 다양한 아웃도어 이벤트를 쉽게 찾고 참여하세요.
              </p>
            </div>
            <div className="card card-hover text-center">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-bold mb-3">AI 버디 매칭</h3>
              <p className="text-neutral-dark-gray">
                당신의 성향과 체력에 맞는 최적의 운동 파트너를 AI가 찾아드립니다.
              </p>
            </div>
            <div className="card card-hover text-center">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="text-xl font-bold mb-3">실시간 안전관리</h3>
              <p className="text-neutral-dark-gray">
                스트레스 지수, 낙상 감지, 위험 지역 경고 등으로 안전을 지켜드립니다.
              </p>
            </div>
            <div className="card card-hover text-center">
              <div className="text-4xl mb-4">🏆</div>
              <h3 className="text-xl font-bold mb-3">게이미피케이션</h3>
              <p className="text-neutral-dark-gray">
                미션, 뱃지, 랭킹 시스템으로 더욱 재미있고 동기부여되는 활동을 경험하세요.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Events */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            인기 이벤트
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card card-hover">
              <div className="w-full h-48 bg-gradient-to-br from-accent-green to-secondary-light-blue rounded-lg mb-4 flex items-center justify-center">
                <span className="text-6xl">🏃‍♀️</span>
              </div>
              <h3 className="text-xl font-bold mb-2">한강 러닝 클럽</h3>
              <p className="text-neutral-dark-gray mb-4">매주 일요일 오전 7시, 반포한강공원</p>
              <div className="flex justify-between items-center">
                <span className="text-primary-yellow font-bold">무료</span>
                <span className="text-sm text-neutral-dark-gray">참가자 24명</span>
              </div>
            </div>
            <div className="card card-hover">
              <div className="w-full h-48 bg-gradient-to-br from-accent-orange to-primary-yellow rounded-lg mb-4 flex items-center justify-center">
                <span className="text-6xl">🥾</span>
              </div>
              <h3 className="text-xl font-bold mb-2">북한산 등반</h3>
              <p className="text-neutral-dark-gray mb-4">토요일 오전 8시, 북한산 우이동 입구</p>
              <div className="flex justify-between items-center">
                <span className="text-primary-yellow font-bold">15,000원</span>
                <span className="text-sm text-neutral-dark-gray">참가자 12명</span>
              </div>
            </div>
            <div className="card card-hover">
              <div className="w-full h-48 bg-gradient-to-br from-secondary-blue to-secondary-light-blue rounded-lg mb-4 flex items-center justify-center">
                <span className="text-6xl">🚴‍♂️</span>
              </div>
              <h3 className="text-xl font-bold mb-2">라이딩 투어</h3>
              <p className="text-neutral-dark-gray mb-4">금요일 오후 6시, 잠실 한강공원</p>
              <div className="flex justify-between items-center">
                <span className="text-primary-yellow font-bold">5,000원</span>
                <span className="text-sm text-neutral-dark-gray">참가자 18명</span>
              </div>
            </div>
          </div>
          <div className="text-center mt-12">
            <button className="btn-primary text-lg">
              더 많은 이벤트 보기 →
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary-blue text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            지금 바로 시작해보세요!
          </h2>
          <p className="text-xl mb-10 opacity-90">
            안전하고 즐거운 아웃도어 활동의 새로운 경험이 여러분을 기다립니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary text-lg px-8 py-4">
              회원가입하기
            </button>
            <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-button hover:bg-white hover:text-secondary-blue transition-all duration-200">
              더 알아보기
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;