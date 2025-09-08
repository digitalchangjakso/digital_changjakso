# 디지털 창작소 홈페이지 v0.1

디지털 창작소는 3D 모델링과 블록코딩교육을 수강한 사람들이 모여, 디지털 기술을 함께 배우고 실습하며, 지역사회에 기여하는 다양한 프로젝트를 추진하는 커뮤니티입니다.

## 기술 스택  

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Deployment**: Vercel
- **Animation**: Framer Motion
- **Icons**: Lucide React

## 주요 기능

- 🏠 **홈페이지**: 커뮤니티 소개 및 주요 활동 소개
- 👥 **커뮤니티**: 멤버 프로필 및 활동 내역
- 📚 **교육과정**: 3D 모델링, 웹개발, 데이터 분석 등 다양한 교육과정
- 🚀 **프로젝트**: 진행 중인 프로젝트 및 완료된 프로젝트 소개
- 🎪 **강동오플제**: 체험 부스 참여 및 사전 신청 시스템
- 💬 **게시판**: 커뮤니티 소통 공간

## 시작하기

### 1. 저장소 클론

```bash
git clone <repository-url>
cd dcs_site_package
```

### 2. 의존성 설치

```bash
npm install
```

### 3. 환경 변수 설정

`.env.local` 파일을 생성하고 다음 내용을 추가하세요:

```env
# Supabase 설정
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# 앱 설정
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Supabase 데이터베이스 설정

1. [Supabase](https://supabase.com)에서 새 프로젝트를 생성합니다.
2. `supabase/schema.sql` 파일의 내용을 Supabase SQL Editor에서 실행합니다.
3. 환경 변수에 Supabase 프로젝트 URL과 API 키를 설정합니다.

### 5. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 결과를 확인하세요.

## 프로젝트 구조

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # 루트 레이아웃
│   ├── page.tsx           # 홈페이지
│   └── globals.css        # 전역 스타일
├── components/            # React 컴포넌트
│   ├── Header.tsx         # 헤더 네비게이션
│   ├── Footer.tsx         # 푸터
│   ├── Hero.tsx           # 메인 히어로 섹션
│   ├── AboutSection.tsx   # 커뮤니티 소개
│   ├── CoursesSection.tsx # 교육과정 섹션
│   ├── ProjectsSection.tsx# 프로젝트 섹션
│   └── FestivalSection.tsx# 강동오플제 섹션
├── lib/                   # 유틸리티 및 설정
│   └── supabase/         # Supabase 클라이언트
└── types/                # TypeScript 타입 정의
    └── database.ts       # 데이터베이스 타입
```

## 배포

### Vercel 배포

1. [Vercel](https://vercel.com)에 계정을 생성합니다.
2. GitHub 저장소를 연결합니다.
3. 환경 변수를 Vercel 프로젝트 설정에 추가합니다.
4. 자동 배포가 시작됩니다.

### 환경 변수 설정 (Vercel)

Vercel 대시보드에서 다음 환경 변수를 설정하세요:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_APP_URL`

## 강동오플제 체험 부스

디지털 창작소는 강동50플러스에서 주최하는 '강동오플제'에 체험 부스로 참여합니다.

### 체험 활동
- 3D 모델링 체험 (Blender)
- 코딩 체험 (Scratch)
- 앱 개발 체험 (MIT App Inventor)

### 특별 혜택
- 체험 완료 시 3D 프린팅 키링 증정
- 정기 교육과정 10% 할인 쿠폰 제공

## 기여하기

1. 이 저장소를 포크합니다.
2. 새로운 기능 브랜치를 생성합니다 (`git checkout -b feature/amazing-feature`)
3. 변경사항을 커밋합니다 (`git commit -m 'Add some amazing feature'`)
4. 브랜치에 푸시합니다 (`git push origin feature/amazing-feature`)
5. Pull Request를 생성합니다.

## 라이선스

이 프로젝트는 MIT 라이선스 하에 있습니다.

## 연락처

- 이메일: digitalchangjakso@gmail.com
- 전화: 02-1234-5678
- 위치: 서울시 강동구
