# resumemandy 코드베이스 분석 및 Lovable 이전 전 초기 평가

점검일 2026-12-02 · 기준 커밋 `824de1b` 및 로컬 작업 트리

이 문서는 Lovable 이전 작업을 시작하기 전의 코드와 검증 상태를 기록한다. 이후 자산 이전, 의존성 정리 및 검증 결과는 [Phase 2 이전 보고서](docs/PHASE_02_MIGRATION_REPORT.md)에 정리했다.

## 요약

`resumemandy`는 정적 TypeScript 데이터로 경력과 프로젝트를 보여주는 React/Vite SPA다. 현재 소스에서 이 사이트를 구동하는 데이터베이스, 인증 또는 애플리케이션 API 연동은 확인되지 않았다. 독립 운영에는 기존 프런트엔드 구조를 유지하고 이미지 제공 방식, 빌드 설정, 배포 메타데이터를 이전하는 접근이 적합하다.

가장 먼저 확보할 것은 이미지 원본이다. 활성 이미지 참조 53개가 모두 `/__l5e/assets-v1/…`로 연결된다. `public/images/`에 대응 파일 여섯 개가 있지만 현재 렌더러는 이 파일들을 참조하지 않고, 나머지 47개 슬라이드의 바이너리는 조사한 작업 트리에 없다. 원본 입수 경로와 공개 권한을 확인한 뒤 경로를 전환해야 한다.

직접 실행한 TypeScript 검사는 통과했다. ESLint는 오류 5개와 경고 9개를 보고했고, 기존 테스트를 Node에서 직접 실행하면 import 해석 단계에서 실패한다. Vercel 배포에 필요한 구조는 갖췄지만, 깨끗한 Git checkout에서의 설치·빌드, Preview 라우팅, 이미지 렌더링은 검증 전이다.

## 1. 프로젝트와 점검 범위

| 항목 | 확인 결과 |
| --- | --- |
| 프로젝트 / 패키지 | `resumemandy` / `vite_react_shadcn_ts@0.0.0` |
| 점검 경로 | 저장소 루트 (`.`) |
| Git | `main` → 로컬 추적 브랜치 `origin/main`, 원격 `https://github.com/smmhk/resumemandy.git` |
| 기존 작업 트리 변경 | `package-lock.json` 수정, `public/images/` 아래 이미지 여섯 개 미추적 |
| 로컬 도구 | Node.js 24.16.0, npm 11.13.0 |
| 주요 스택 | React 18.3.1, TypeScript 5.8.3, Vite 5.4.21, React SWC plugin 3.11.0, Tailwind CSS 4.0.0, shadcn/ui와 Radix UI, React Router 6.30.1, ESLint 9.32.0. 버전은 설치본과 작업 트리 lockfile 기준 |
| 동작 보고 | 의뢰자가 `npm install` 후 로컬 실행 성공과 일부 이미지 표시 실패를 보고함 |

원격 Git 최신 상태, Lovable/Vercel 관리 화면, 배포본, 외부 이미지 응답은 조회하지 않았다. 로컬 소스, 설정, Git 인덱스, lockfile 및 설치된 직접 의존성을 읽었다. 빌드 산출물 생성을 피하기 위해 `npm run build`와 개발 서버는 실행하지 않았다.

## 2. 현재 아키텍처

```mermaid
flowchart TD
    HTML["index.html"] --> ENTRY["src/main.tsx"]
    ENTRY --> APP["App · ErrorBoundary · 전역 Providers"]
    ENTRY --> CSS["src/index.css · Tailwind"]
    APP --> ROUTER["BrowserRouter"]
    ROUTER --> HOME["/ · Index"]
    ROUTER --> STYLE["/style-guide · StyleGuide"]
    ROUTER --> NF["* · NotFound"]
    HOME --> SECTIONS["Layout · Navigation · 포트폴리오 섹션"]
    SECTIONS --> DATA["portfolio-data.ts · portfolio.ts"]
    SECTIONS --> PROJECTS["ProjectsSection · featuredOnly"]
    PROJECTS --> GALLERIES["SlideGallery · MancouverGallery"]
    GALLERIES --> LIGHTBOX["ImageGallery"]
    DATA --> POINTERS["src/assets/*.asset.json"]
    GALLERIES --> POINTERS
    POINTERS --> ASSET["브라우저 이미지 요청 /__l5e/assets-v1/…"]
    APP --> STORAGE["ThemeProvider · localStorage"]
    HTML --> FONTS["Google Fonts"]
    PROJECTS --> EXTERNAL["외부 프로젝트 및 대시보드 링크"]
```

| 경로 | 역할 |
| --- | --- |
| `index.html`, `src/main.tsx`, `src/App.tsx` | HTML 진입점, `createRoot`, 전역 CSS, 오류 경계, 테마·토스트·툴팁·Query provider, 라우팅 |
| `src/pages/` | `Index.tsx`가 포트폴리오를 조립하며 `StyleGuide.tsx`가 디자인 문서를, `NotFound.tsx`가 알 수 없는 경로의 화면을 제공 |
| `src/components/sections/`, `src/components/timeline/` | 소개·경력·프로젝트·기술·학력·연락처와 타임라인 표현 |
| `src/components/`, `src/components/ui/` | Layout, Navigation, SkipLink, BackToTop, 갤러리, 테마 및 shadcn/ui 기반 공용 UI와 데모 모듈 |
| `src/data/portfolio-data.ts`, `src/types/portfolio.ts` | 포트폴리오 콘텐츠와 타입. 각 섹션이 정적 데이터를 직접 import |
| `src/hooks/`, `src/lib/utils.ts` | 스크롤·현재 섹션·뷰포트·토스트 훅과 클래스 결합 유틸리티 |
| `src/assets/`, `public/` | Lovable 이미지 포인터와 정적 제공 파일. Git에 추적된 public 파일은 `favicon.ico`, `robots.txt`, `placeholder.svg` |
| `tests/` | 경력 데이터 검증 테스트 한 건 |
| `vite.config.ts`, `tsconfig*.json` | Tailwind/Vite/SWC, 개발 서버, `@/` 별칭 및 TypeScript 설정 |
| `src/index.css`, `tailwind.config.ts`, `postcss.config.js`, `components.json` | Tailwind v4 CSS 테마, 레거시 설정, 비어 있는 PostCSS plugin 설정, shadcn/ui 생성 설정 |
| `eslint.config.js`, `README.md`, `AGENTS.md`, `SPECIFICATION.md`, `roadmap.md`, `.lovable/` | 린트, 운영 문서, 에이전트 규칙, 명세와 Lovable 작업 기록 |

홈은 하나의 `ProjectsSection`에 `featuredOnly`를 전달해 대표 프로젝트와 기타 프로젝트를 구분한다. `ProjectsSection.tsx`는 `proj-4`, `proj-5`에 각각 갤러리를 연결한다. `SlideGallery.tsx`는 `import.meta.glob`으로 50개 포인터를 불러 숫자순으로 정렬한다. `ImageGallery.tsx`의 상태는 열린 이미지 번호와 썸네일 펼침 여부다. 초기 썸네일 수는 3개이며, 라이트박스는 전체 배열을 순환한다. 이 동작과 프로젝트 링크는 `AGENTS.md`의 유지 조건이다.

테마 설정은 Context와 `localStorage`를 사용한다. 갤러리와 스크롤은 브라우저·React 상태에 의존한다. `App.tsx`는 QueryClient를 만들지만 `src/`에서 `useQuery`나 `useMutation` 호출은 찾지 못했다. Radix Toast와 Sonner가 모두 마운트되며, Sonner는 별도로 `next-themes`의 훅을 사용한다. 토스트 통합과 테마 일관성은 실제 호출과 화면을 점검한 뒤 결정할 수 있다.

## 3. 의존성 인벤토리

`package.json`에 production 53개와 development 22개가 선언돼 있다. 아래 분류는 `src/main.tsx`에서 시작하는 정적 소스 import와 설정 파일을 기준으로 한다. 전이 의존성, 설정/CSS 처리, 향후 사용 의도가 제거 판단에 영향을 줄 수 있다.

### Production

| 분류 | 직접 의존성 |
| --- | --- |
| 현재 앱에서 참조 | `react`, `react-dom`, `react-router-dom`, `@tanstack/react-query`, `class-variance-authority`, `clsx`, `tailwind-merge`, `date-fns`, `lucide-react`, `next-themes`, `sonner`, `@radix-ui/react-slot`, `@radix-ui/react-toast`, `@radix-ui/react-tooltip` |
| 현재 진입점에서 도달하지 않은 소스에서 참조 | `@gsap/react`, `gsap`, `framer-motion`, `swiper`, `embla-carousel-react`, `cmdk`, `input-otp`, `react-day-picker`, `react-hook-form`, `react-resizable-panels`, `recharts`, `vaul` |
| 현재 진입점에서 도달하지 않은 Radix UI | `@radix-ui/react-` 접두사 뒤에 `accordion`, `alert-dialog`, `aspect-ratio`, `avatar`, `checkbox`, `collapsible`, `context-menu`, `dialog`, `dropdown-menu`, `hover-card`, `label`, `menubar`, `navigation-menu`, `popover`, `progress`, `radio-group`, `scroll-area`, `select`, `separator`, `slider`, `switch`, `tabs`, `toggle`, `toggle-group` |
| 설정 참조 | `tailwindcss-animate`는 `tailwind.config.ts`에서 참조됨. `src/index.css`에 `@config` 선언이 없어 실제 생성 CSS에서 기능 사용 여부 확인 필요 |
| 직접 소스 참조 미발견 | `@hookform/resolvers`, `zod` |

### Development

| 분류 | 직접 의존성 |
| --- | --- |
| 빌드 및 타입 | `vite`, `@vitejs/plugin-react-swc`, `typescript`, `@types/node`, `@types/react`, `@types/react-dom`, `tailwindcss`, `@tailwindcss/vite` |
| 린트 | `eslint`, `@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `typescript-eslint` |
| CSS 정리 후보 | `@tailwindcss/postcss`, `@tailwindcss/typography`, `autoprefixer`, `postcss`, `tw-animate-css`. 직접 사용 및 전이 역할을 각각 확인하고 생성 CSS를 비교한 뒤 정리 |
| Lovable | `lovable-tagger@1.1.11`, `@lovable.dev/vite-plugin-dev-server-bridge@1.3.3`, `@lovable.dev/vite-plugin-hmr-gate@1.8.3` |

`vite.config.ts`는 `lovable-tagger`를 최상위에서 import하고 development mode에서만 플러그인을 등록한다. 따라서 일반 production mode에서 등록을 건너뛰어도 설정을 읽을 때 패키지는 필요하다. `npm run build:dev`는 development mode를 지정한다. bridge와 gate는 로컬 Vite 설정과 소스에서 등록·import를 찾지 못했다. 독립 운영의 핵심 의존성은 위 빌드·타입·린트 도구 및 실제 화면에서 사용하는 React/UI 패키지다. Lovable 플러그인 정리 시 Vite/SWC의 기본 HMR을 검증한다.

`package-lock.json`은 v3이다. 작업 트리 lockfile의 직접 의존성 선언은 `package.json`과 일치하며 설치 버전도 직접 확인했다. HEAD lockfile에는 manifest에 선언된 bridge와 gate가 없다. 로컬 diff는 두 패키지 추가와 여러 `peer` 플래그 변경을 포함한다. 깨끗한 checkout의 `npm ci` 동작은 미검증이며, 현 상태에서는 재현성이 위험하다. `bun.lockb`도 추적 중이므로 승인 후 npm을 기준으로 확정하고 두 lockfile의 처리 정책을 문서화한다. Tailwind 본체 4.0.0과 Vite 플러그인 4.1.14가 실제로 해석되므로 정리 전 CSS 회귀를 확인한다.

## 4. 이미지와 외부 자산

`portfolio-data.ts`가 프로필과 Chocolate Commerce 프리뷰를, `MancouverGallery.tsx`가 예약 사이트 스크린샷을, `SlideGallery.tsx`가 발표 슬라이드를 공급한다. 53개 JSON의 `url`은 같은 출처의 루트 기준 `/__l5e/assets-v1/…` 경로다. 이 경로에 대응하는 정적 파일이나 Vite proxy 설정은 저장소에서 확인되지 않았다. JSON에는 `r2_key` 필드가 있지만 이를 사용한 Storage SDK 호출은 없고, 메타데이터만으로 실제 버킷 또는 원본 다운로드 가능 여부를 확정할 수 없다.

| 포인터 | 로컬 대응 후보 | 처리 |
| --- | --- | --- |
| `src/assets/Mandy.png.asset.json` | `public/images/Mandy (1).png` | 내용 확인 후 소문자 파일명 `/images/mandy.png` 사용 제안 |
| `src/assets/charlie-chocolate-screenshot.png.asset.json` | `public/images/charlie-chocolate-screenshot.png` | 확인 후 해당 `/images/` 경로로 변경 |
| `src/assets/mancouver-home.png.asset.json` | `public/images/mancouver-home.png` | 확인 후 해당 `/images/` 경로로 변경 |
| `src/assets/entrepreneurship-slides/slide-{1,2,3}.jpg.asset.json` | `public/images/entrepreneurship-slide-{1,2,3}.jpg` | 각각 확인 후 번호 유지 |
| `src/assets/entrepreneurship-slides/slide-{4..50}.jpg.asset.json` | 로컬 대응 파일 없음 | 연속 번호 4~50에 해당하는 JPG 47개를 확보해 `public/images/entrepreneurship-slide-{4..50}.jpg`로 저장 제안 |

로컬 후보 6개는 PNG/JPEG 파일 시그니처와 포인터의 바이트 크기가 각각 일치한다. 픽셀 비교, 완전한 디코딩, 원본 해시 및 공개 권한은 미검증이다. 미추적 파일이므로 로컬에 존재해도 현재 Git checkout 기반 배포에 포함되지 않는다.

승인 후 원본 발표 자료와 스크린샷 보관본, Lovable 프로젝트 자산 내보내기 순으로 확보 가능 여부를 확인한다. 라이브 URL에서 복구하는 경우 소유자 권한과 이용 허가를 확인한다. 원본의 시각적 일치, 번호, 형식, 공개 가능한 정보 범위를 검수하고 추적 대상에 포함한다. `portfolio-data.ts`와 `MancouverGallery.tsx`를 로컬 URL로 전환하고, `SlideGallery.tsx`는 번호가 명시된 로컬 목록에서 전체 배열을 구성한다. 경로는 Vercel 도메인 루트 기준이며 서브경로 배포가 필요해지면 `base` 정책을 함께 결정한다. 대체 이미지와 복구 실패 처리 여부는 원본 확보 결과에 따라 결정한다.

`index.html`은 Google Fonts에서 Inter와 Libre Baskerville을 불러오고 `/placeholder.svg`를 preload한다. 소스 검색에서 placeholder를 실제 이미지로 쓰는 코드는 찾지 못했다. Unsplash URL은 `ui/animated-sections-1.tsx`, `ui/expand-on-hover.tsx`, `ui/slideshow.tsx`에 있으며 현재 라우트의 정적 import 그래프 밖이다. 메인 포트폴리오 복구 목록에는 포함되지 않는다.

## 5. 백엔드, 외부 서비스 및 비밀 관리

| 항목 | 소스에서 확인한 범위 |
| --- | --- |
| DB·인증·API | 조사한 소스에서 Supabase SDK, DB client, 로그인/세션 처리, 앱 데이터 `fetch`, 서버 API 디렉터리를 찾지 못했다. Supabase와 Lovable은 Mancouver 사례 설명에 등장한다. |
| 외부 링크 | `portfolio-data.ts`에서 Chocolate Commerce 포트폴리오, 온라인 스토어/POS, Looker Studio, Mancouver, GitHub, LinkedIn으로 링크를 제공한다. 브라우저가 페이지 데이터를 받아오기 위해 해당 서비스를 호출하는 구조는 확인되지 않았다. |
| 환경 변수 | 로컬 루트에서 `.env*`를 찾지 못했고, 앱 설정과 소스에서 `import.meta.env` 또는 `process.env` 사용을 찾지 못했다. 독립 운영에 필수인 앱 환경 변수는 현재 소스에서 확인되지 않았다. |
| 비밀 | 제한된 패턴 검색은 manifest/lockfile에서만 일치했다. Git 이력과 호스팅 설정은 검사 범위 밖이다. `.gitignore`에는 `*.local`만 있고 `.env` 전체 규칙은 없다. 환경 파일이 필요해질 경우 ignore 규칙을 마련하고 클라이언트에 포함되는 `VITE_*`에는 비밀을 넣지 않는다. |
| 호스팅 및 자동화 | `README.md`에 Lovable 게시·Git 동기화 절차가 있다. `index.html`의 canonical, `og:url`, `twitter:url`, JSON-LD URL은 `resumemandy.lovable.app` 도메인을 사용한다. 실제 배포, Git 연동, 도메인 제어 상태는 별도 확인 대상이다. |

## 6. 품질과 위험 평가

| 위험 | 수준 | 근거 및 대응 |
| --- | --- | --- |
| 원본 자산 손실 또는 불완전 이전 | 높음 | 47개 미확보, 6개 미추적. 자산 보존과 공개 권한 확인을 가장 먼저 진행 |
| 깨끗한 설치 및 빌드 재현성 | 높음 | HEAD lockfile 불일치, npm/Bun lockfile 공존. 승인 후 clean checkout에서 npm 기준으로 검사 |
| 라우팅 및 검색 메타데이터 | 중간 | `BrowserRouter`, Vercel 설정 미발견, Lovable URL 하드코딩. 직접 진입과 공유 메타데이터를 Preview에서 확인 |
| 품질 검사 공백 | 중간 | 린트 실패, 기존 테스트 실행 설정 부재. 검사를 복구하고 갤러리·라우팅 회귀를 추가 |
| 의존성 유지보수 및 보안 | 중간 | 여러 UI/애니메이션 패키지가 도달 그래프 밖이며 최신 advisory 상태 미조사. 직접·전이 및 dev/production 영향 구분 필요 |
| 접근성과 전송량 | 중간 | 사용자 정의 라이트박스에 키보드 이동과 ARIA 표시는 있지만 포커스 트랩·복귀 구현은 찾지 못했다. 썸네일 lazy loading에도 원본 URL을 공유하므로 50개 펼침 시 요청·디코딩 비용을 측정할 필요가 있음 |

- **검증 결과** `node node_modules/typescript/bin/tsc --noEmit -p tsconfig.app.json` 및 `tsconfig.node.json` 검사 통과. `npm run build` 스크립트는 별도 타입 검사를 호출하지 않는다.
- **린트** `npm run lint`는 오류 5개와 경고 9개로 실패했다. 오류는 `src/components/ui/animated-sections-1.tsx:42`, `command.tsx:24`, `scroller-1.tsx:273`, `textarea.tsx:5`, `tailwind.config.ts:136`이다. 경고는 Fast Refresh export 규칙이다.
- **테스트** `tests/portfolio-data.test.ts`는 경력 한 건의 시작일, 종료일, 재직 여부를 검증한다. `node --test tests/portfolio-data.test.ts`는 확장자 없는 ESM import에서 `ERR_MODULE_NOT_FOUND`로 중단됐다. `package.json`에 테스트 스크립트가 없다. 향후 Vite와 동일한 alias/JSON 해석을 지원하는 테스트 실행 방식을 정한다.
- **오류 처리** `ErrorBoundary.tsx`는 렌더링 오류를 기록하고 새로고침 UI와 오류 문자열을 표시한다. 대표 이미지·갤러리에서 이미지 로드 실패용 `onError` 처리를 찾지 못했다. 배포 시 상세 오류 노출과 이미지 실패 상태를 함께 점검한다.
- **보안 검토** 프로젝트 외부 링크의 `target="_blank"` 사용에는 `rel="noopener noreferrer"`가 지정돼 있다. `ui/chart.tsx`의 `dangerouslySetInnerHTML`은 생성된 스타일을 주입한다. 현재 라우트에서 도달하지 않으며, 재사용할 때 외부 입력을 CSS 경계에 전달하는지 검토한다. 의존성 advisory와 실제 HTTP 보안 헤더는 이번에 검증하지 않았다.
- **유지보수와 접근성** `ProjectsSection.tsx`의 갤러리 선택은 프로젝트 ID와 결합돼 있다. 자산 이전에는 기존 렌더러를 유지하고, 갤러리가 늘어날 때 데이터 타입에 설정을 둘지 판단한다. `HeaderSection.tsx`는 이름을 두 개의 `h1`으로 렌더링한다. 제목 탐색, 라이트박스 포커스 복귀, 배경 요소의 탭 접근, 모바일 화면, reduced motion을 브라우저에서 점검한다.
- **성능** `SlideGallery.tsx`의 eager glob은 메타데이터를 로드하고, 이미지 네트워크 요청은 렌더링된 `img`가 수행한다. 별도 썸네일 생성, 이미지 폭·품질 조정, placeholder preload 제거는 Preview 측정 후 판단한다.

## 7. 빌드와 배포 준비 상태

로컬 `npm run dev`는 Vite를 포트 8080과 `::` 호스트 설정으로 실행한다. 네트워크 노출이 필요 없는 개발 환경에서는 루프백 바인딩을 검토한다. `npm run build`는 Vite production build, `npm run build:dev`는 development mode build, `npm run preview`는 빌드 미리보기다. Vite 기본 출력은 `dist/`이며 로컬 설정에는 출력 변경이 없다. `package.json`에는 Node/npm 버전 고정 설정이 없다.

Vercel에서는 Vite preset, 저장소 루트, `npm ci`, `npm run build`, `dist`를 설정안으로 사용한다. 설치에 devDependencies가 포함되어야 한다. 로컬과 Preview에 동일한 지원 Node LTS 계열을 선정하고 빌드 로그에서 버전을 확인한다. 현재 코드 기준으로 Vercel 앱 환경 변수는 필요하지 않다. 운영 도메인은 승인 후 HTML 메타데이터에 반영하며 런타임 서버나 DB 추가는 현재 구조에서 요구되지 않는다.

`/style-guide` 직접 접속과 새로고침에는 SPA fallback이 필요하다. 저장소에서 `vercel.json`을 찾지 못했으므로 승인 후 Vercel rewrite를 검토한다. Preview에서 정적 이미지·JS·CSS가 원래 파일과 올바른 Content-Type으로 응답하고, 없는 이미지가 HTML fallback으로 성공 처리되지 않는지 확인한다. 알 수 없는 페이지가 React의 `NotFound`를 보여도 HTTP 상태가 200일 수 있으므로 별도 404 응답이 필요한지 판단한다. [Vercel 공식 Vite 배포 가이드](https://vercel.com/docs/frameworks/frontend/vite)

## 8. 확인된 사실과 미검증 항목

### 확인된 사실

- 로컬 소스와 설정은 읽을 수 있다. React SPA, 정적 데이터, Lovable 포인터 53개 및 대응 파일 후보 6개를 확인했다.
- Lovable tagger는 Vite 설정에서 직접 로드되고, bridge/gate는 manifest에 선언돼 있다. 로컬 코드에서 DB·인증·앱 API 연결은 확인되지 않았다.
- 작업 트리 lockfile과 HEAD에 차이가 있고, 타입 검사·린트·테스트 직접 실행의 결과를 위에 기록했다.

### 미검증 항목

- Lovable가 현재 이미지 경로를 제공하는지, 저장소 밖의 원본·백업이 존재하는지, 여섯 파일이 원본과 동일한지 확인하지 않았다. 어느 이미지가 실제 브라우저에서 실패하는지와 HTTP 응답은 조사하지 않았다.
- Lovable Cloud/Supabase 관리 리소스, Git 자동 동기화, 원격 브랜치 최신 상태, DNS, Vercel 연결, 권한과 배포 환경 변수는 로컬 소스로 확정할 수 없다.
- 깨끗한 환경의 `npm ci`, Vite 프로덕션 빌드, 사이트와 외부 링크의 실제 응답, 보안 advisory, 비밀 이력, 실측 성능과 접근성은 후속 검증이 필요하다.

## 9. 우선순위와 이전 로드맵

| 우선순위 | 작업 | 완료 기준 |
| --- | --- | --- |
| P0 | 여섯 로컬 파일 보존·검수, 슬라이드 4~50 원본 확보, Lovable/Git/도메인 제어 상태 확인 | 53개 이미지에 출처와 배포 가능 상태가 기록되고 복구 불가 항목은 사용자 결정으로 남음 |
| P1 | `public/images/`로 전환, Lovable tagger·bridge·gate 정리, npm lockfile 재현성 확보 | 브라우저 이미지 요청에서 `/__l5e/` 의존이 사라지고 clean checkout 설치·빌드와 기본 HMR이 통과 |
| P1 | 타입 검사·린트·테스트 실행 경로 복구, SPA fallback과 메타데이터 준비, Vercel Preview 검증 | 검사 결과가 재현되고 직접 라우트 접근, 이미지 MIME, 공유 태그 및 외부 링크가 검증됨 |
| P2 | 도달하지 않는 공용 UI, CSS 중복 및 Query·Toast provider 검토, 이미지 오류와 포커스 처리 개선 | 변경별 화면·기능 회귀 검증, 실제 근거로 의존성 정리 및 접근성 개선 |
| P3 | 운영 문서, 변경 검토와 롤백 절차, 성능 측정 및 주기적 의존성 점검 | 독립 운영 절차 재현 가능, 자산과 의존성 유지 책임 명확화 |

폴더는 `src/pages/`, `src/components/{sections,timeline,ui}/`, `src/data/`, `src/types/`, `src/hooks/`, `src/lib/`, `tests/`를 유지하고 배포 자산은 `public/images/`에 정리한다. `src/assets/`의 Lovable 포인터는 배포에 필요한 로컬 자산의 일치와 롤백 경로를 확인한 후 정리한다. `.lovable/` 문서는 이력 보존 가치를 판단해 처리한다.

1. **기준선 확보** 기존 lockfile diff와 미추적 이미지의 소유·출처를 확인한다. Lovable의 Git 자동 반영 여부와 차단 시점을 확인하고 운영 기준 커밋을 기록한다.
2. **자산 전환** `migration/assets`처럼 범위가 분명한 브랜치에서 이미지와 포인터 소비자를 같이 변경한다. `ProjectsSection featuredOnly`와 초기 썸네일 제한, 전체 라이트박스 탐색을 검증한다.
3. **도구 전환** 별도 변경 단위에서 Lovable 플러그인과 lockfile을 정리하고 npm 설치, 타입 검사, 린트, 테스트, 빌드와 HMR을 확인한다. 불필요한 UI 의존성 정리는 기능 이전 이후로 분리한다.
4. **배포 검증** 승인 후 Preview에서 직접 라우트, 모바일 레이아웃, 이미지, 메타데이터, 외부 링크를 검사한다. 운영 이전은 사용자 승인과 롤백 기준 확보 후 진행한다.
5. **운영 인수** `main`을 운영 기준으로 유지하고 주제별 브랜치와 작은 변경 단위를 사용한다. 검토 시 자산 변경은 목록과 화면, 의존성 변경은 manifest/lockfile diff와 검사 결과, 배포 변경은 Preview 증거를 첨부한다.

AI 에이전트에게는 각 작업의 허용 경로, 보존할 UI 동작, 검증 명령을 지정한다. 작업 시작 때 `AGENTS.md`와 Git 상태를 읽고 사용자 변경을 보존하며, 계획과 실제 diff를 비교해 리뷰한다. 의존성 설치·원격 작업·배포는 승인 범위를 명시한 작업에서 진행한다.

## 10. 완료 체크리스트

- [x] 로컬 소스, Git 기준 상태, 의존성 및 Lovable 연결 지점 조사
- [x] 이미지 포인터 53개와 로컬 파일 6개 조사, 누락 슬라이드 범위 확인
- [x] 타입 검사, 린트, 기존 테스트의 직접 실행 결과 기록
- [ ] 사용자 승인 및 이미지 원본·공개 권한·관리 계정 상태 확인
- [ ] 이미지 경로 전환과 Git 추적 확인. 대표 이미지, 슬라이드 1~50, 모바일 및 키보드 라이트박스 검사
- [ ] npm lockfile 기준 확정, Lovable 개발 패키지 제거 후 clean install·타입·린트·테스트·빌드·HMR 확인
- [ ] Preview에서 SPA 직접 진입, 정적 파일 응답, 외부 링크, canonical/OG/Twitter/JSON-LD 및 오류 화면 확인
- [ ] 운영 전환 승인, 배포 기준 커밋과 롤백 경로 확인, 독립 개발·배포 절차 문서화

이번 점검에서 작성한 파일은 이 보고서 한 개다. 권고 사항의 구현은 사용자 승인 이후에 진행한다.

