# 디지털 창작소 홈페이지 배포 가이드

## 배포 전 체크리스트

### 1. 환경 변수 설정
- [ ] `.env.local` 파일 생성
- [ ] Supabase URL 설정
- [ ] Supabase Anon Key 설정

### 2. Supabase 설정
- [ ] Supabase 프로젝트 생성
- [ ] 데이터베이스 스키마 적용 (`supabase/schema.sql`)
- [ ] RLS 정책 확인

### 3. Vercel 배포

#### 방법 1: Vercel CLI
```bash
# Vercel CLI 설치
npm i -g vercel

# 로그인
vercel login

# 배포
vercel
```

#### 방법 2: Vercel 웹사이트
1. https://vercel.com 접속
2. GitHub 계정으로 로그인
3. "New Project" 클릭
4. GitHub 저장소 연결
5. 환경 변수 설정
6. 배포

### 4. 환경 변수 설정 (Vercel)
Vercel 대시보드에서 다음 환경 변수들을 설정:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

### 5. 도메인 설정
- [ ] 커스텀 도메인 연결 (선택사항)
- [ ] SSL 인증서 확인

## 배포 후 확인사항

- [ ] 홈페이지 정상 로딩
- [ ] 다크모드 호환성 확인
- [ ] 반응형 디자인 확인
- [ ] 모든 섹션 정상 표시
- [ ] 강동오플제 섹션 확인

## 문제 해결

### 일반적인 문제들
1. **환경 변수 오류**: Vercel 대시보드에서 환경 변수 재설정
2. **빌드 실패**: 로컬에서 `npm run build` 테스트
3. **Supabase 연결 오류**: URL과 키 확인

### 연락처
- 개발자: [연락처 정보]
- Supabase 지원: https://supabase.com/docs
- Vercel 지원: https://vercel.com/docs
