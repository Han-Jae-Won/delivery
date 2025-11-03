# 배달의기수 웹사이트 리뉴얼 - MVP UI/UX 프로토타입

> 전국 화물운송 서비스 "배달의기수" 웹사이트 리뉴얼 프로젝트의 HTML/CSS/JS 기반 MVP 프로토타입입니다.

## 📋 프로젝트 개요

이 프로토타입은 배달의기수 웹사이트 리뉴얼 실행계획서를 바탕으로 제작된 **인터랙티브 프로토타입**입니다. 실제 기능은 구현되지 않았으나, UI/UX 플로우와 디자인 시스템을 확인할 수 있습니다.

### 주요 특징

- ✅ **순수 HTML/CSS/JS** - 프레임워크 의존성 없음
- ✅ **Mockup 데이터** - 실제와 유사한 샘플 데이터 포함
- ✅ **반응형 디자인** - 모바일, 태블릿, 데스크톱 지원
- ✅ **인터랙티브 컴포넌트** - 모달, 탭, 폼 검증 등
- ✅ **Design System** - CSS Variables 기반 테마 시스템

## 🗂️ 폴더 구조

```
mvp-ui_20251103/
├── index.html                 # 메인 랜딩 페이지
├── README.md                  # 프로젝트 문서 (본 파일)
├── assets/
│   ├── css/
│   │   ├── theme.css         # 테마 변수 (색상, 간격, 타이포그래피 등)
│   │   ├── main.css          # 메인 스타일 (레이아웃, 기본 컴포넌트)
│   │   └── components.css    # UI 컴포넌트 스타일
│   ├── js/
│   │   ├── mockup-data.js    # 샘플 데이터
│   │   ├── navigation.js     # 네비게이션 로직
│   │   └── main.js           # 유틸리티 함수
│   └── images/placeholder/   # 이미지 플레이스홀더
└── pages/
    ├── dashboard.html        # 대시보드 (통계, 최근 주문)
    ├── delivery-order.html   # 배송신청하기 (4단계 폼)
    ├── order-history.html    # 이용내역확인 (주문 목록, 추적)
    ├── vehicle-info.html     # 차량정보 (차량 비교, 선택 가이드)
    ├── mypage.html          # 마이페이지 (마일리지, 주소, 카드)
    └── settings.html        # 설정 (프로필, 결제, 알림, 보안)
```

## 🚀 실행 방법

### 1. 로컬에서 실행

이 프로젝트는 정적 HTML 파일로 구성되어 있어 웹 서버만 있으면 실행 가능합니다.

#### 방법 A: Python 내장 서버 사용 (권장)

```bash
# 프로젝트 폴더로 이동
cd mvp-ui_20251103

# Python 3
python -m http.server 8000

# 또는 Python 2
python -m SimpleHTTPServer 8000

# 브라우저에서 http://localhost:8000 접속
```

#### 방법 B: Node.js http-server 사용

```bash
# http-server 설치 (전역)
npm install -g http-server

# 프로젝트 폴더에서 실행
http-server -p 8000

# 브라우저에서 http://localhost:8000 접속
```

#### 방법 C: VS Code Live Server 사용

1. VS Code에서 `index.html` 열기
2. 우클릭 → "Open with Live Server" 선택
3. 자동으로 브라우저에서 열림

### 2. 파일 직접 열기

간단한 테스트의 경우 `index.html`을 브라우저에서 직접 열 수 있습니다. (단, 일부 기능이 제한될 수 있음)

## 📄 페이지 목록

### 1. **index.html** - 메인 랜딩 페이지
- Hero 섹션 (CTA 버튼)
- 6가지 핵심 서비스 소개
- 실시간 서비스 현황 통계
- 이용 방법 안내
- 고객 후기

### 2. **pages/dashboard.html** - 대시보드
- 오늘 배송 건수, 총 배송 건수, 운행 기사, 매출 KPI
- 주간 배송 추이 차트
- 최근 활동 타임라인
- 최근 주문 테이블

### 3. **pages/delivery-order.html** - 배송신청하기
- **4단계 스테퍼 UI**:
  - 1단계: 배송 정보 입력 (출발지, 도착지, 발송인/수령인 정보)
  - 2단계: 차량 선택 (8종 차량 중 선택)
  - 3단계: 요금 확인 (상세 요금 내역)
  - 4단계: 결제 (카드 선택, 마일리지 사용)
- 폼 검증 및 에러 처리
- 진행 상태 표시

### 4. **pages/order-history.html** - 이용내역확인
- **탭 구조**: 전체 / 진행중 / 완료 / 취소
- 전체 주문 테이블 (검색, 필터, 정렬)
- 진행중 주문 카드 뷰 (실시간 추적, 기사 연락)
- 주문 상세 모달
- 후기 작성 기능

### 5. **pages/vehicle-info.html** - 차량정보
- **차량 유형별 필터**: 전체 / 퀵 / 소형 / 중형 / 대형
- 차량 카드 그리드 (사진, 사양, 요금)
- 차량 상세 모달 (사양, 추천 화물)
- 차량 선택 가이드
- 배송신청 바로가기

### 6. **pages/mypage.html** - 마이페이지
- 사용자 프로필 카드
- 마일리지 현황 및 히스토리
- 저장된 주소 관리 (추가, 수정, 삭제)
- 등록된 카드 관리 (기본 카드 설정)
- 최근 주문 내역

### 7. **pages/settings.html** - 설정
- **탭 구조**: 프로필 / 결제수단 / 알림 / 보안
- **프로필**: 기본 정보 수정, 회원 유형 변경
- **결제수단**: 카드 관리, 자동 결제 설정
- **알림**: SMS/이메일/푸시 알림 설정
- **보안**: 비밀번호 변경, 로그인 기록, 계정 탈퇴

## 🎨 디자인 시스템

### 컬러 팔레트

```css
/* Primary - 물류/배송 느낌의 블루 */
--primary-color: #2563EB;
--primary-light: #60A5FA;
--primary-dark: #1E40AF;

/* Secondary - 신뢰감 있는 그린 */
--secondary-color: #10B981;
--secondary-light: #34D399;
--secondary-dark: #059669;

/* Accent - 강조용 오렌지 */
--accent-color: #F59E0B;

/* Status Colors */
--success-color: #10B981;  /* 배송완료 */
--warning-color: #F59E0B;  /* 배송대기 */
--error-color: #EF4444;    /* 취소 */
--info-color: #3B82F6;     /* 배송중 */
```

### 타이포그래피

```css
/* Font Family */
--font-family-base: -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo',
                    'Pretendard', 'Noto Sans KR', 'Malgun Gothic', sans-serif;

/* Font Sizes */
--font-size-xs: 0.75rem;   /* 12px */
--font-size-sm: 0.875rem;  /* 14px */
--font-size-base: 1rem;    /* 16px */
--font-size-lg: 1.125rem;  /* 18px */
--font-size-xl: 1.25rem;   /* 20px */
--font-size-2xl: 1.5rem;   /* 24px */
--font-size-3xl: 1.875rem; /* 30px */
--font-size-4xl: 2.25rem;  /* 36px */
--font-size-5xl: 3rem;     /* 48px */
```

### 간격 시스템

```css
--spacing-xs: 0.25rem;  /* 4px */
--spacing-sm: 0.5rem;   /* 8px */
--spacing-md: 1rem;     /* 16px */
--spacing-lg: 1.5rem;   /* 24px */
--spacing-xl: 2rem;     /* 32px */
--spacing-2xl: 3rem;    /* 48px */
--spacing-3xl: 4rem;    /* 64px */
```

### 반응형 브레이크포인트

```css
--breakpoint-sm: 640px;   /* 모바일 */
--breakpoint-md: 768px;   /* 태블릿 */
--breakpoint-lg: 1024px;  /* 데스크톱 */
--breakpoint-xl: 1280px;  /* 대형 데스크톱 */
```

## 🧩 주요 컴포넌트

### UI 컴포넌트

- **Card** - 기본 카드, 피처 카드, 통계 카드
- **Button** - Primary, Secondary, Outline, Ghost (Small, Large 사이즈)
- **Form** - Input, Textarea, Select, Checkbox, Radio
- **Table** - 데이터 테이블, 검색, 정렬
- **Badge** - Success, Warning, Error, Info, Neutral
- **Modal** - 모달 다이얼로그 (헤더, 바디, 푸터)
- **Toast** - 토스트 알림 (4가지 타입)
- **Tabs** - 탭 네비게이션
- **Progress Bar** - 진행률 표시
- **Stepper** - 단계별 프로세스 표시
- **Skeleton** - 로딩 스켈레톤

### JavaScript 유틸리티

```javascript
// 토스트 알림
window.utils.showToast(message, type, duration);

// 모달 제어
window.utils.openModal(modalId);
window.utils.closeModal(modalId);

// 폼 검증
window.utils.validateForm(formElement);

// 로딩 상태
window.utils.showLoading(element);
window.utils.hideLoading(element);

// 포맷팅
window.utils.formatCurrency(amount);    // 55000 → ₩55,000
window.utils.formatNumber(number);      // 1234 → 1,234
window.utils.formatDate(dateString);    // 2025-11-03 14:30
window.utils.getStatusBadge(status);    // HTML Badge 생성
```

## 📊 Mockup 데이터 구조

`assets/js/mockup-data.js` 파일에는 다음 데이터가 포함되어 있습니다:

```javascript
mockupData = {
    users: [...]           // 4명의 사용자 (회원/법인)
    vehicles: [...]        // 8종 차량 (오토바이~5톤 윙바디)
    orders: [...]          // 3개의 주문 (진행중, 완료)
    dashboard: {...}       // 대시보드 통계 및 추이
    mileageHistory: [...]  // 마일리지 적립/사용 내역
    cards: [...]           // 등록된 카드 3장
    savedAddresses: [...]  // 저장된 주소 3개
    notices: [...]         // 공지사항
    faqs: [...]            // 자주 묻는 질문
    reviews: [...]         // 고객 후기
    priceEstimate: {...}   // 요금 견적 샘플
}
```

### 데이터 접근 방법

```javascript
// 전체 데이터 가져오기
const users = getMockupData('users');

// 특정 ID 데이터 가져오기
const user = getMockupData('users', 1);

// 필터링
const members = filterMockupData('users', user => user.role === '회원');

// 정렬
const sortedOrders = sortMockupData('orders', 'createdAt', true);
```

## 🔧 커스터마이징 가이드

### 1. 색상 변경

`assets/css/theme.css`에서 CSS Variables 수정:

```css
:root {
    --primary-color: #YOUR_COLOR;
    --secondary-color: #YOUR_COLOR;
    /* ... */
}
```

### 2. 데이터 변경

`assets/js/mockup-data.js`에서 mockupData 객체 수정:

```javascript
const mockupData = {
    users: [
        { id: 1, name: "새 사용자", email: "new@example.com", ... }
    ],
    // ...
};
```

### 3. 새 페이지 추가

1. `pages/` 폴더에 새 HTML 파일 생성
2. 기존 페이지의 헤더/푸터 복사
3. `assets/js/` 스크립트 링크 추가
4. 네비게이션 메뉴에 링크 추가

### 4. 컴포넌트 재사용

components.css에서 클래스 조합:

```html
<button class="btn btn-primary btn-lg">큰 버튼</button>
<div class="card feature-card">피처 카드</div>
<span class="badge badge-success">성공 배지</span>
```

## 📱 반응형 디자인

- **320px+**: 모바일 (세로)
- **768px+**: 태블릿 (가로)
- **1024px+**: 데스크톱
- **1440px+**: 대형 데스크톱

모바일에서는:
- 그리드가 1열로 변경
- 네비게이션이 햄버거 메뉴로 전환
- 폰트 크기 축소 (16px → 14px)

## 🚧 제한사항

이 프로토타입은 **UI/UX 데모 목적**으로 제작되었으며, 다음 기능은 구현되지 않았습니다:

- ❌ 실제 백엔드 API 연동
- ❌ 데이터베이스 저장
- ❌ 사용자 인증 (로그인/회원가입)
- ❌ 실제 결제 처리
- ❌ 실시간 배송 추적
- ❌ 파일 업로드
- ❌ 지도 API 연동

## 🔄 다음 단계 (실제 개발 시)

1. **기술 스택 선택**
   - Frontend: React 18+ / Next.js
   - State: Zustand / Redux Toolkit
   - Styling: Tailwind CSS / CSS-in-JS
   - Build: Vite / Webpack

2. **백엔드 개발**
   - API 서버 구축 (Node.js / Django / Spring Boot)
   - 데이터베이스 설계 (PostgreSQL / MongoDB)
   - 인증/인가 (JWT / OAuth)

3. **외부 서비스 연동**
   - 결제 PG (Nice Payments / KG이니시스)
   - 지도 API (카카오맵 / 네이버맵)
   - SMS 발송 (알리고 / 문자API)

4. **DevOps**
   - CI/CD 파이프라인 구축
   - 클라우드 배포 (AWS / Azure / GCP)
   - 모니터링 (Sentry / Datadog)

## 📞 문의

프로젝트 관련 문의사항이 있으시면:

- 📧 Email: info@deliveryknight.com
- ☎️ Phone: 1600-2491

## 📝 라이선스

© 2025 배달의기수(주). All rights reserved.

---

**제작일**: 2025-11-03
**버전**: 1.0.0
**상태**: MVP 프로토타입
