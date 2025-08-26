# Munbakplay 컴포넌트 사용 가이드라인

## 🎯 필수 컴포넌트 사용 정책

### 핵심 원칙
- **외부 UI 라이브러리 금지**: Material-UI, Ant Design, React Bootstrap 등 사용 금지
- **Munbakplay 컴포넌트 우선**: 모든 UI 요소는 기본 제공 컴포넌트 활용
- **일관된 디자인 시스템**: theme/tokens.js의 디자인 토큰 준수

## 📦 사용 가능한 컴포넌트

### 1. Button (`src/components/Button/Button.jsx`)
```jsx
// ✅ 올바른 사용법
import Button from '../components/Button/Button.jsx';

<Button variant="primary" size="medium" onClick={handleClick}>
  등록하기
</Button>

// ❌ 잘못된 사용법
<button className="btn btn-primary">등록하기</button>
```
**Variants**: primary, secondary, accent, danger, ghost  
**Sizes**: small, medium, large

### 2. Typography (`src/components/Typography/Typography.jsx`)
```jsx
// ✅ 올바른 사용법
import Typography from '../components/Typography/Typography.jsx';

<Typography variant="h1" color="primary">제목</Typography>
<Typography variant="body">본문 텍스트</Typography>

// ❌ 잘못된 사용법
<h1 style={{color: '#333'}}>제목</h1>
<p>본문 텍스트</p>
```
**Variants**: h1, h2, h3, body, caption, subtitle, overline

### 3. EventCard (`src/components/Card/EventCard.jsx`)
```jsx
// ✅ 올바른 사용법
import EventCard from '../components/Card/EventCard.jsx';

<EventCard
  title="캠핑 체험"
  image="/images/camping.jpg"
  date="2024-03-15"
  location="지리산"
  price={50000}
  category="캠핑"
  spotsLeft={5}
  onRegister={handleRegister}
  onFavorite={handleFavorite}
/>
```

### 4. CategoryCard (`src/components/Card/CategoryCard.jsx`)
카테고리 표시용 카드 컴포넌트

### 5. SearchBar (`src/components/Search/SearchBar.jsx`)
검색 기능을 위한 컴포넌트

### 6. Navigation 컴포넌트들
- `Header/Header.jsx`
- `Navigation/NavBar.jsx`
- `Footer/Footer.jsx`

### 7. Hero (`src/components/Hero/Hero.jsx`)
메인 히어로 섹션 컴포넌트

### 8. Carousel (`src/components/Carousel/Carousel.jsx`)
이미지/콘텐츠 캐러셀 컴포넌트

## 🚨 강제 규칙 (ESLint 적용)

### 금지된 패턴
```javascript
// ❌ 외부 UI 라이브러리 사용 금지
import { Button } from '@mui/material';
import { Button } from 'antd';
import Button from 'react-bootstrap/Button';

// ❌ 인라인 스타일링 금지 (특별한 경우 제외)
<div style={{backgroundColor: '#ff6b35'}}>

// ❌ CSS-in-JS 라이브러리 사용 금지
import styled from 'styled-components';
```

### 권장 패턴
```javascript
// ✅ Munbakplay 컴포넌트 사용
import Button from '../components/Button/Button.jsx';
import Typography from '../components/Typography/Typography.jsx';
import { theme } from '../theme/tokens.js';

// ✅ 테마 토큰 사용
const styles = {
  backgroundColor: theme.colors.primary.orange,
  padding: theme.spacing.md
};
```

## 🛠️ VS Code 설정

### 자동 완성 스니펫
- `btn` → Button 컴포넌트 import
- `typo` → Typography 컴포넌트 import
- `mun-btn` → Button 컴포넌트 사용법
- `mun-typo` → Typography 컴포넌트 사용법

### 린트 명령어
```bash
npm run lint          # 린트 검사
npm run lint:fix      # 자동 수정
```

## 📁 프로젝트 구조 규칙

```
src/
├── components/           # 재사용 가능한 컴포넌트
│   ├── Button/
│   ├── Card/
│   ├── Typography/
│   └── ...
├── pages/               # 페이지 컴포넌트
├── theme/
│   └── tokens.js        # 디자인 시스템 토큰
└── main.jsx
```

### 파일 명명 규칙
- 컴포넌트: PascalCase (Button.jsx, EventCard.jsx)
- 폴더: PascalCase (Button/, Card/)
- 유틸리티: camelCase (utils.js, helpers.js)

## ⚠️ 예외 상황

다음 경우에만 새로운 컴포넌트 생성 허용:
1. 기존 컴포넌트로 구현 불가능한 고유 기능
2. 팀 리드의 명시적 승인
3. 디자인 시스템 확장이 필요한 경우

## 🔧 개발 워크플로우

1. **컴포넌트 확인**: 필요한 UI가 기존 컴포넌트로 구현 가능한지 확인
2. **Props 검토**: 컴포넌트의 Props 인터페이스 확인
3. **테마 활용**: 필요시 theme/tokens.js의 디자인 토큰 사용
4. **린트 검사**: 커밋 전 `npm run lint` 실행 필수
5. **컴포넌트 테스트**: 데모 페이지에서 동작 확인

## 📝 컴포넌트 추가 프로세스

새 컴포넌트 필요시:
1. 기존 컴포넌트 재검토
2. 팀 논의 및 승인
3. 디자인 시스템 일관성 확인
4. PropTypes 정의 필수
5. 데모 페이지 업데이트
6. 이 가이드라인 문서 업데이트

---
**마지막 업데이트**: 2024년 3월