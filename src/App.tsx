import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ROUTES } from '@/constants';

// Layout Components
import Layout from '@/components/layout/Layout';

// Pages
import HomePage from '@/pages/Home/HomePage';
import EventsPage from '@/pages/Events/EventsPage';
import EventDetailPage from '@/pages/EventDetail/EventDetailPage';
import BuddyPage from '@/pages/Buddy/BuddyPage';
import CommunityPage from '@/pages/Community/CommunityPage';
import MyPage from '@/pages/MyPage/MyPage';
import LoginPage from '@/pages/Auth/LoginPage';
import SignupPage from '@/pages/Auth/SignupPage';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Public Auth Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          
          {/* Main App with Layout */}
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path={ROUTES.EVENTS} element={<EventsPage />} />
            <Route path={ROUTES.EVENT_DETAIL} element={<EventDetailPage />} />
            <Route path={ROUTES.BUDDY} element={<BuddyPage />} />
            <Route path={ROUTES.COMMUNITY} element={<CommunityPage />} />
            <Route path={ROUTES.MY_PAGE} element={<MyPage />} />
          </Route>
          
          {/* 404 Route */}
          <Route
            path="*"
            element={
              <div className="flex items-center justify-center min-h-screen bg-white">
                <div className="text-center">
                  <h1 className="text-6xl font-bold text-black mb-4">404</h1>
                  <p className="text-xl text-neutral-dark-gray mb-8">
                    페이지를 찾을 수 없습니다
                  </p>
                  <a href="/" className="btn-primary">
                    홈으로 돌아가기
                  </a>
                </div>
              </div>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;