# haedal-profile

해달(Haedal)의 미니멀 라이트 개인 프로필·포트폴리오 웹 페이지입니다.  
Figma 시안(`Draft 01 — Personal Notebook`, Desktop `1440px` / Mobile `390px`)의 토큰과 컴포넌트를 기반으로 구현되었습니다.

## 실행 방법

```bash
pnpm install
pnpm dev
```

프로덕션 정적 빌드:

```bash
pnpm build
pnpm preview
```

## 콘텐츠 수정

소개 문구, 프로젝트 목록, 기술 스택, 경력, 소셜 링크는 모두 [`src/data/profile.ts`](./src/data/profile.ts) 한 곳에서 수정할 수 있습니다.
