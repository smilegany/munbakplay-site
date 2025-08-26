import React from 'react';
import { Link } from 'react-router-dom';

const SignupPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-yellow to-primary-bright-yellow flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-card shadow-card p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-black mb-2">
            🌟 MunbakPlay
          </h1>
          <p className="text-neutral-dark-gray">
            새로운 계정을 만드세요
          </p>
        </div>

        <form className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-black mb-2">
              이름
            </label>
            <input
              id="name"
              type="text"
              required
              className="w-full px-3 py-3 border border-neutral-gray rounded-button focus:outline-none focus:ring-2 focus:ring-primary-yellow"
              placeholder="이름을 입력하세요"
            />
          </div>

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

          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-black mb-2">
              비밀번호 확인
            </label>
            <input
              id="confirmPassword"
              type="password"
              required
              className="w-full px-3 py-3 border border-neutral-gray rounded-button focus:outline-none focus:ring-2 focus:ring-primary-yellow"
              placeholder="비밀번호를 다시 입력하세요"
            />
          </div>

          <button
            type="submit"
            className="w-full btn-primary text-lg"
          >
            회원가입
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-neutral-dark-gray">
            이미 계정이 있으신가요?{' '}
            <Link to="/login" className="font-medium text-secondary-blue hover:text-secondary-dark-blue">
              로그인
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;