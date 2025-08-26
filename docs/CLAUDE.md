# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 🎯 프로젝트 개요

### 문박플레이(MunbakPlay) - AI 기반 아웃도어 활동 플랫폼

**비전**: 모든 사람이 안전하고 즐겁게 아웃도어 활동을 즐길 수 있도록 돕는 한국 최고의 AI 기반 아웃도어 플랫폼

**목표**: 영국의 'Let's Do This'를 벤치마킹하여 한국 시장에 최적화된 PWA(Progressive Web App)를 구축하고, AI 버디 매칭 및 실시간 안전 모니터링 시스템을 통해 독보적인 사용자 경험을 제공합니다.

### 핵심 기능
- **이벤트 플랫폼**: 달리기, 하이킹, 사이클링 등 다양한 아웃도어 이벤트의 검색, 필터링, 예약, 결제 기능
- **SafeBuddy AI 시스템**: 사용자의 성향과 체력 데이터를 분석하여 최적의 운동 버디를 찾아주는 AI 매칭 시스템
- **실시간 안전 관리**: 스트레스 지수, 낙상 감지, 위험 지역 경고, SOS 긴급 구조 등 사용자 안전을 위한 실시간 모니터링 기능
- **커뮤니티 및 소셜**: 팀 활동, 랭킹 시스템, 미션, 뱃지 등 게이미피케이션 요소를 활용한 커뮤니티 기능
- **개인화 시스템**: 시간, 계절, 날씨, 재방문 여부에 따라 달라지는 맞춤형 스플래시 스크린과 메시지

## 🛠 개발 환경 설정

### 필수 요구사항
```bash
# System Requirements
- Node.js 18.0.0 이상
- npm 8.0.0 이상 또는 yarn
- Git
- VS Code (권장 에디터)
```

### 프로젝트 초기 설정
```bash
# 1. 저장소 클론
git clone https://github.com/smilegany/munbakplay-site.git
cd munbakplay-site

# 2. 의존성 설치
npm install

# 3. 환경 변수 설정
cp .env.example .env.local

# 4. .env.local 파일 편집 (필수 API 키 입력)
# REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
# REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
# REACT_APP_FIREBASE_PROJECT_ID=your_project_id
# REACT_APP_KAKAO_MAP_API_KEY=your_kakao_map_key
# REACT_APP_PG_MERCHANT_ID=your_pg_merchant_id

# 5. 개발 서버 실행
npm run dev
```

### 주요 스크립트
```bash
npm run dev          # 개발 서버 실행 (http://localhost:3000)
npm run build        # 프로덕션 빌드
npm run test         # 테스트 실행
npm run test:watch   # 테스트 감시 모드
npm run lint         # ESLint 코드 검사
npm run format       # Prettier 코드 포맷팅
npm run analyze      # 번들 크기 분석
npm run storybook    # 스토리북 실행
```

## 🏗 기술 스택

### 프론트엔드
- **Core**: React 18 + TypeScript 5
- **스타일링**: Styled Components + Tailwind CSS
- **상태관리**: Zustand / Context API
- **라우팅**: React Router v6
- **폼 관리**: React Hook Form + Yup
- **PWA**: Workbox + Service Worker
- **UI 라이브러리**: Material-UI / Ant Design

### 백엔드
- **BaaS**: Firebase
  - Firestore (데이터베이스)
  - Authentication (인증)
  - Cloud Functions (서버리스 함수)
  - Cloud Storage (파일 저장소)
  - Realtime Database (실시간 데이터)
- **마이크로서비스**: Node.js + Express

### AI/ML
- **SafeBuddy AI**: TensorFlow.js
- **버디 매칭 알고리즘**: 사용자 데이터 기반 협업 필터링
- **자연어 처리**: NLP for 채팅 모더레이션

### 결제 시스템
- **PG사**: KG이니시스
- **간편결제**: 
  - 카카오페이
  - 네이버페이
  - 토스페이
  - 삼성페이

### 외부 API
- **지도**: 카카오맵 API
- **날씨**: OpenWeatherMap API
- **소셜 로그인**: 
  - 카카오
  - 네이버
  - 구글
  - 애플

## 📁 프로젝트 구조

```
문박플레이/
├── public/
│   ├── index.html
│   ├── manifest.json
│   ├── robots.txt
│   ├── service-worker.js
│   └── icons/
│       ├── icon-72x72.png
│       ├── icon-96x96.png
│       ├── icon-128x128.png
│       ├── icon-144x144.png
│       ├── icon-152x152.png
│       ├── icon-192x192.png
│       ├── icon-384x384.png
│       └── icon-512x512.png
├── src/
│   ├── components/        # 재사용 컴포넌트
│   │   ├── common/       # 공통 컴포넌트
│   │   ├── layout/       # 레이아웃 컴포넌트
│   │   └── features/     # 기능별 컴포넌트
│   ├── pages/            # 페이지 컴포넌트
│   │   ├── Home/
│   │   ├── Events/
│   │   ├── EventDetail/
│   │   ├── Buddy/
│   │   ├── Community/
│   │   └── MyPage/
│   ├── hooks/            # 커스텀 훅
│   ├── services/         # API 서비스
│   ├── store/            # 상태 관리
│   ├── utils/            # 유틸리티 함수
│   ├── styles/           # 글로벌 스타일
│   ├── types/            # TypeScript 타입 정의
│   ├── constants/        # 상수
│   ├── assets/           # 이미지, 폰트 등
│   ├── App.tsx
│   └── index.tsx
├── .env.local
├── .eslintrc.json
├── .prettierrc
├── package.json
├── tsconfig.json
└── README.md
```

## 📱 주요 페이지 및 기능

### 1. 스플래시 스크린 (Splash Screen)
**역할**: 앱 시작 시 사용자에게 개인화된 환영 메시지를 표시하고, 백그라운드에서 초기 데이터 로딩
- 시간대/계절별 테마 적용
- 재방문 여부 및 성취 시스템(뱃지) 표시
- 로딩 애니메이션

### 2. 메인 페이지 (Home Screen)
**역할**: 사용자의 활동 대시보드 역할. 개인화된 정보, 추천 이벤트, 빠른 실행 버튼 제공
- AI 버디 매칭 카드
- 온보딩 태스크
- 이벤트 미리보기
- SafeLink 모니터링 현황 표시

### 3. 이벤트 찾기 페이지 (Events)
**역할**: 사용자가 원하는 아웃도어 이벤트를 발견하고 탐색하는 주요 화면
- AI 기반 검색/필터링
- 1,022개 이상의 이벤트 리스트
- 활동 카테고리별 이벤트 그룹핑
- 무한 스크롤

### 4. 이벤트 상세 페이지 (Event Detail)
**역할**: 특정 이벤트에 대한 모든 정보를 제공하고, 예약 및 결제를 진행
- 이벤트 정보
- 코스 지도
- 참가비
- 환불 정책
- 참가자 후기
- '찜하기' 및 '예약하기' 버튼

### 5. 버디 페이지 (Buddy System)
**역할**: AI 버디 매칭과 관련된 모든 활동을 관리하는 전용 페이지
- 일일 미션
- 실시간 리더보드
- 추천 버디 목록
- 버디와의 실시간 위치 및 안전 확인

### 6. 커뮤니티 페이지 (Community)
**역할**: 사용자들이 정보를 공유하고 소통하는 공간
- 6가지 주요 카테고리(이벤트 조직자, 러닝 클럽 등)
- 그룹 생성 및 관리
- 활동 기록 공유
- 실시간 채팅

### 7. 마이페이지 (My Page)
**역할**: 사용자의 개인 정보, 설정, 활동 기록을 관리하는 허브
- 프로필 편집
- 예약한/관심/참가 완료 이벤트 목록
- 알림/개인정보 보호 설정
- 연결된 트래커 관리

## 🎨 디자인 시스템

### 색상 팔레트
```css
/* Primary Colors */
--yellow: #FFFF00;
--bright-yellow: #F7FF00;
--yellow-green: #E8FF00;

/* Secondary Colors */
--blue: #0066FF;
--dark-blue: #003399;
--light-blue: #66B3FF;

/* Neutral Colors */
--white: #FFFFFF;
--light-gray: #F5F5F5;
--gray: #CCCCCC;
--dark-gray: #666666;
--black: #000000;

/* Accent Colors */
--green: #00CC66;
--red: #FF3333;
--orange: #FF6600;
```

### 타이포그래피
```css
/* Font Family */
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;

/* Headings */
h1: 3.5rem, font-weight: 900, line-height: 1.1;
h2: 2.5rem, font-weight: 800, line-height: 1.2;
h3: 1.875rem, font-weight: 700, line-height: 1.3;
h4: 1.5rem, font-weight: 600, line-height: 1.4;

/* Body Text */
body-large: 1.125rem, font-weight: 400, line-height: 1.6;
body-regular: 1rem, font-weight: 400, line-height: 1.5;
body-small: 0.875rem, font-weight: 400, line-height: 1.4;
```

### 컴포넌트 스타일
```css
/* Cards */
border-radius: 12px;
box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
padding: 1.5rem;
transition: all 0.3s ease;

/* Buttons */
border-radius: 6px;
padding: 12px 24px;
font-weight: 600;
transition: all 0.2s ease;

/* Images */
border-radius: 8px;
object-fit: cover;
```

### 반응형 브레이크포인트
```css
/* Mobile */ @media (min-width: 320px)
/* Tablet */ @media (min-width: 768px)
/* Desktop */ @media (min-width: 1024px)
/* Wide */ @media (min-width: 1440px)
```

## 📈 개발 로드맵

### Phase 1: MVP (1-3개월) ✅
**사용자 기능**:
- 회원가입, 로그인(소셜 로그인 포함)
- 프로필 관리
- 알림 설정

**이벤트 기능**:
- 참가자: 이벤트 목록 조회, 상세 페이지 열람, 검색 및 필터링
- 주최자: 이벤트 등록(기본 정보, 일정, 장소, 참가비), 참가자 명단 관리

**결제**: 기본 결제 시스템 연동 (KG이니시스 등 PG사 연동)

**PWA 기능**: manifest.json 설정, '홈 화면에 추가' 기능 구현

### Phase 2: 1차 고도화 (4-6개월) 🔄
**AI 버디 매칭**:
- AI 엔진 설계 및 훈련 (활동 성향, 체력 수준 분석)
- 버디 추천 로직 구현 및 UI/UX 설계

**SafeLink 모니터링**:
- 모니터링 대시보드 구현 (스트레스, UV, 낙상 감지 시뮬레이션)
- 위험 지역 진입 감지 및 알림 시스템 구현

**결제 시스템 고도화**:
- 카카오페이, 네이버페이, 토스페이 등 한국형 간편결제 연동
- 단체 예약 시 정산 시스템 설계

**위치 기능**:
- 카카오맵 API 연동 및 경로 추적 기능 구현

### Phase 3: 2차 고도화 (7-9개월) 📅
**소셜 안전 네트워크**:
- 실시간 채팅(Socket.io) 및 친구 추가/관리 기능
- 안전 리포트 공유 및 투표 시스템
- AI 기반 모더레이션 시스템(NLP, 패턴 분석) 개발

**개인화 시스템**:
- 시간, 계절, 날씨, 재방문 패턴 기반의 동적 스플래시 스크린 및 메시지
- 방문 패턴 분석 및 성취 시스템(뱃지, 포인트) 구현

**UI/UX 디자인 고도화**:
- 시각적 요소(그라데이션, 애니메이션) 적용
- 다크/라이트 테마 자동 전환 기능

**기술 고도화**:
- 오프라인 지도 캐싱 및 네트워크 복구 시 데이터 동기화
- 푸시 알림 시스템 구축

## 🔥 Firebase 구조

### Firestore Collections
```javascript
// users - 사용자 정보
{
  uid: string,
  email: string,
  displayName: string,
  photoURL: string,
  profile: {
    age: number,
    gender: string,
    fitnessLevel: string,
    interests: string[],
    achievements: Achievement[]
  },
  settings: {
    notifications: boolean,
    privacy: PrivacySettings,
    language: string
  },
  createdAt: timestamp,
  updatedAt: timestamp
}

// events - 이벤트 데이터
{
  id: string,
  title: string,
  description: string,
  category: string,
  date: timestamp,
  location: GeoPoint,
  price: number,
  capacity: number,
  organizerId: string,
  participants: string[],
  images: string[],
  tags: string[]
}

// bookings - 예약 정보
{
  id: string,
  userId: string,
  eventId: string,
  status: 'pending' | 'confirmed' | 'cancelled',
  paymentInfo: PaymentInfo,
  createdAt: timestamp
}

// buddies - 버디 매칭
{
  id: string,
  users: string[],
  matchScore: number,
  activities: Activity[],
  createdAt: timestamp
}

// communities - 커뮤니티
{
  id: string,
  name: string,
  category: string,
  members: string[],
  posts: Post[],
  createdAt: timestamp
}
```

### Firebase Security Rules
```javascript
// firestore.rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own data
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Events are public read, write only for organizers
    match /events/{eventId} {
      allow read: if true;
      allow write: if request.auth != null && 
        request.auth.uid == resource.data.organizerId;
    }
    
    // Bookings are private to users
    match /bookings/{bookingId} {
      allow read, write: if request.auth != null && 
        request.auth.uid == resource.data.userId;
    }
  }
}
```

## 🧪 테스트

### 유닛 테스트
```bash
# 모든 유닛 테스트 실행
npm run test:unit

# 특정 파일 테스트
npm run test:unit -- Button.test.tsx

# 커버리지 리포트
npm run test:coverage
```

### E2E 테스트
```bash
# Cypress E2E 테스트
npm run test:e2e

# Headless 모드
npm run test:e2e:headless
```

### 테스트 구조
```
src/
├── components/
│   ├── Button/
│   │   ├── Button.tsx
│   │   ├── Button.test.tsx
│   │   └── Button.stories.tsx
```

## 🤝 협업 가이드

### Git 브랜치 전략
```
main          # 프로덕션 배포
  ├── develop # 개발 통합 브랜치
  │   ├── feature/login    # 기능 개발
  │   ├── feature/payment  # 기능 개발
  │   └── feature/buddy    # 기능 개발
  └── hotfix/critical-bug  # 긴급 수정
```

### 커밋 메시지 규칙
```bash
feat: 새로운 기능 추가
fix: 버그 수정
docs: 문서 수정
style: 코드 포맷팅, 세미콜론 누락 등
refactor: 코드 리팩토링
test: 테스트 추가 또는 수정
chore: 빌드 작업, 패키지 매니저 설정 등

# 예시
git commit -m "feat: 카카오 소셜 로그인 구현"
git commit -m "fix: 이벤트 목록 무한 스크롤 버그 수정"
git commit -m "docs: README에 환경 변수 설정 가이드 추가"
```

### Pull Request 템플릿
```markdown
## 📋 작업 내용
- 구현한 기능에 대한 설명

## 🔍 변경 사항
- 주요 변경 파일 목록
- 변경 로직 설명

## ✅ 테스트
- [ ] 유닛 테스트 통과
- [ ] E2E 테스트 통과
- [ ] 로컬 환경에서 테스트 완료

## 📸 스크린샷
- UI 변경 시 스크린샷 첨부

## 🔗 관련 이슈
- Fixes #123
```

### 코드 스타일
```javascript
// ESLint + Prettier 설정
{
  "extends": ["react-app", "prettier"],
  "rules": {
    "indent": ["error", 2],
    "quotes": ["error", "single"],
    "semi": ["error", "always"],
    "no-console": "warn"
  }
}
```

### 네이밍 컨벤션
- **컴포넌트**: PascalCase (예: `EventCard.tsx`)
- **함수/변수**: camelCase (예: `getUserData`)
- **상수**: UPPER_SNAKE_CASE (예: `API_BASE_URL`)
- **CSS 클래스**: kebab-case (예: `event-card-title`)
- **파일명**: 컴포넌트는 PascalCase, 그 외는 camelCase

## 🚀 배포

### 환경별 설정
```bash
# 개발 환경
REACT_APP_ENV=development
REACT_APP_API_URL=https://dev-api.munbakplay.com

# 스테이징 환경
REACT_APP_ENV=staging
REACT_APP_API_URL=https://staging-api.munbakplay.com

# 프로덕션 환경
REACT_APP_ENV=production
REACT_APP_API_URL=https://api.munbakplay.com
```

### 배포 URL
- **개발**: https://dev.munbakplay.com
- **스테이징**: https://staging.munbakplay.com
- **프로덕션**: https://munbakplay.com

### CI/CD (GitHub Actions)
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm run test
      - run: npm run build
      - uses: FirebaseExtended/action-hosting-deploy@v0
```

## ⚡ 성능 최적화

### 목표 지표
- **FCP (First Contentful Paint)**: < 1.8s
- **TTI (Time to Interactive)**: < 3.9s
- **CLS (Cumulative Layout Shift)**: < 0.1
- **Lighthouse Score**: 90+

### 최적화 전략
```javascript
// Code Splitting
const EventDetail = lazy(() => import('./pages/EventDetail'));

// Image Optimization
<img src="image.webp" loading="lazy" alt="Event" />

// Bundle Size Optimization
// - Tree shaking
// - Dynamic imports
// - Compression (gzip/brotli)

// Service Worker Caching
// - Static assets caching
// - API response caching
// - Offline fallback pages
```

### 모니터링
- **Sentry**: 에러 트래킹
- **Google Analytics**: 사용자 행동 분석
- **Firebase Performance**: 성능 모니터링

## 🔒 보안

### 주요 고려사항
```javascript
// 환경 변수 관리
// - .env.local 파일은 절대 커밋하지 않음
// - GitHub Secrets 사용

// XSS 방지
// - React의 자동 이스케이핑 활용
// - dangerouslySetInnerHTML 사용 최소화

// CSRF 방지
// - Firebase Auth 토큰 검증
// - Same-origin 정책 적용

// 입력값 검증
// - 클라이언트 + 서버 양측 검증
// - SQL Injection 방지 (Firestore 사용)
```

### 보안 체크리스트
- [ ] HTTPS 적용
- [ ] 민감한 정보 암호화
- [ ] Rate limiting 적용
- [ ] 보안 헤더 설정
- [ ] 정기적인 의존성 업데이트

## 🐛 문제 해결

### 자주 발생하는 이슈

#### 1. Firebase 연결 오류
```bash
# 해결방법
1. .env.local 파일의 Firebase 설정 확인
2. Firebase 프로젝트 권한 확인
3. 네트워크 연결 상태 확인
```

#### 2. PWA 설치 안됨
```bash
# 해결방법
1. HTTPS 연결 확인
2. manifest.json 유효성 검사
3. Service Worker 등록 확인
4. Chrome DevTools > Application 탭에서 디버깅
```

#### 3. 빌드 실패
```bash
# 해결방법
1. Node 버전 확인 (18.0.0 이상)
2. npm cache clean --force
3. node_modules 삭제 후 재설치
4. TypeScript 에러 확인
```

#### 4. 카카오맵 로드 실패
```bash
# 해결방법
1. API 키 유효성 확인
2. 도메인 등록 확인
3. 스크립트 로드 순서 확인
```

## 📚 참고 자료

### 공식 문서
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Firebase Documentation](https://firebase.google.com/docs)
- [PWA Guide](https://web.dev/progressive-web-apps/)

### 디자인 참고
- [Let's Do This](https://www.letsdothis.com)
- [Material Design](https://material.io/design)
- [Tailwind CSS](https://tailwindcss.com)

### API 문서
- [Kakao Map API](https://apis.map.kakao.com)
- [KG이니시스 결제](https://manual.inicis.com)

## 💻 개발팀 정보

### 프로젝트 관리
- **GitHub**: https://github.com/smilegany/munbakplay-site
- **이슈 트래커**: GitHub Issues
- **프로젝트 보드**: GitHub Projects

### 연락처
- **개발 리드**: @smilegany
- **디자인**: TBD
- **백엔드**: TBD

### 기여 방법
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'feat: Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

This project is proprietary and confidential.

---

**Last Updated**: 2024-08-19
**Version**: 1.0.0