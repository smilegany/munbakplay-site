import React from 'react';
import { EVENT_CATEGORIES } from '@/constants';

const EventsPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-black mb-4">
          이벤트 찾기 🔍
        </h1>
        <p className="text-lg text-neutral-dark-gray">
          다양한 아웃도어 활동에 참여해보세요!
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-card shadow-card p-6 mb-8">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="이벤트, 장소, 키워드로 검색하세요..."
              className="w-full px-4 py-3 border border-neutral-gray rounded-button focus:outline-none focus:ring-2 focus:ring-primary-yellow"
            />
          </div>
          <button className="btn-primary whitespace-nowrap">
            검색하기
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4">카테고리</h2>
        <div className="flex flex-wrap gap-3">
          {Object.entries(EVENT_CATEGORIES).map(([key, category]: [string, any]) => (
            <button
              key={key}
              className="px-6 py-3 bg-neutral-light-gray hover:bg-primary-yellow rounded-button transition-colors flex items-center space-x-2"
            >
              <span>{category.icon}</span>
              <span className="font-medium">{category.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Sample Event Cards */}
        {Array.from({ length: 9 }).map((_, index) => (
          <div key={index} className="card card-hover">
            <div className="w-full h-48 bg-gradient-to-br from-primary-yellow to-primary-bright-yellow rounded-lg mb-4 flex items-center justify-center">
              <span className="text-4xl">🏃‍♀️</span>
            </div>
            <h3 className="text-xl font-bold mb-2">
              샘플 이벤트 {index + 1}
            </h3>
            <p className="text-neutral-dark-gray mb-3">
              이벤트 설명이 여기에 들어갑니다. 장소와 시간 등 기본 정보를 포함합니다.
            </p>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-neutral-dark-gray">📍 서울 강남구</span>
              <span className="text-sm text-neutral-dark-gray">⏰ 2024-09-01</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-primary-yellow font-bold text-lg">
                {index % 3 === 0 ? '무료' : `${(index + 1) * 5000}원`}
              </span>
              <button className="btn-secondary text-sm">
                참여하기
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center mt-12">
        <button className="btn-primary text-lg px-8 py-4">
          더 많은 이벤트 보기
        </button>
      </div>
    </div>
  );
};

export default EventsPage;