import React from 'react';
import { Link } from 'react-router-dom';

const LoginPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-yellow to-primary-bright-yellow flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-card shadow-card p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-black mb-2">
            🌟 MunbakPlay
          </h1>
          <p className="text-neutral-dark-gray">
            계정에 로그인하세요
          </p>
        </div>

        <form className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-black mb-2">
              이메일
            </label>
            <input
              id="email"
              type="email"
              required
              className="w-full px-3 py-3 border border-neutral-gray rounded-button focus:outline-none focus:ring-2 focus:ring-primary-yellow"
              placeholder="이메일을 입력하세요"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-black mb-2">
              비밀번호
            </label>
            <input
              id="password"
              type="password"
              required
              className="w-full px-3 py-3 border border-neutral-gray rounded-button focus:outline-none focus:ring-2 focus:ring-primary-yellow"
              placeholder="비밀번호를 입력하세요"
            />
          </div>

          <button
            type="submit"
            className="w-full btn-primary text-lg"
          >
            로그인
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-neutral-dark-gray">
            계정이 없으신가요?{' '}
            <Link to="/signup" className="font-medium text-secondary-blue hover:text-secondary-dark-blue">
              회원가입
            </Link>
          </p>
        </div>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-neutral-gray" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-neutral-dark-gray">또는</span>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <button className="w-full flex justify-center items-center px-4 py-3 border border-neutral-gray rounded-button hover:bg-neutral-light-gray transition-colors">
              <span className="mr-2">🔍</span>
              구글로 로그인
            </button>
            <button className="w-full flex justify-center items-center px-4 py-3 border border-neutral-gray rounded-button hover:bg-neutral-light-gray transition-colors">
              <span className="mr-2">💬</span>
              카카오로 로그인
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;