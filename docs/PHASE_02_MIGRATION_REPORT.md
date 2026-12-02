# Phase 2 — 독립 개발 환경 이전 보고서

2026-12-02 · `resumemandy` · 로컬 `main`, 기준 커밋 `824de1b`

## 요약

GitHub와 npm을 기준으로 개발 규칙과 README를 정리했다. Vite에서 Lovable 플러그인을 제거하고 npm manifest와 lockfile을 동기화했다. [이전 전 초기 평가](../PROJECT_ANALYSIS.md)에서 누락으로 기록한 슬라이드 47개를 포함해, Phase 2 완료 시점에 앱의 이미지 53개가 모두 로컬 파일로 연결됐다. 이번 단계에서는 기존 이미지 변경과 페이지·갤러리 구현을 보존했다.

## 현재 상태와 이미지 인벤토리

작업 시작 시 `package-lock.json`, `src/components/MancouverGallery.tsx`, `src/components/SlideGallery.tsx`, `src/data/portfolio-data.ts`에 로컬 변경이 있었다. `PROJECT_ANALYSIS.md`와 `public/images/`는 미추적 상태였다. 기존 이미지 소스 세 파일과 초기 분석 문서는 이번 단계에서 편집하지 않았다. lockfile의 Lovable 항목은 요청에 따라 제거했다.

| 종류 | 개수 | 현재 경로 및 확인 결과 |
| --- | ---: | --- |
| 프로필 사진 | 1 | `/images/Mandy%20(1).png` → `public/images/Mandy (1).png` |
| Chocolate Commerce 미리보기 | 1 | `/images/charlie-chocolate-screenshot.png` |
| Mancouver 스크린샷 | 1 | `/images/mancouver-home.png` |
| Entrepreneurship 발표 자료 | 50 | `/images/entrepreneurship-slide-{1..50}.jpg` |
| 누락·깨진 경로 | 0 | 원본 포인터 53개의 바이트 크기와 대응 파일 일치 |

현재 갤러리는 1~50번 순서로 로컬 참조를 만들고, 기본 썸네일 세 개와 전체 라이트박스 배열을 사용한다. 활성 앱 이미지에 `/__l5e/assets-v1/` 참조가 없다. `src/assets/`의 포인터 53개와 `.lovable/` 문서 두 개는 이전 및 롤백 기록으로 보존했다. 도달하지 않는 데모 컴포넌트의 Unsplash 참조는 기존 상태다. 원본 53개 외에 `index.html`이 preload하는 `public/placeholder.svg`도 존재한다.

## 개발 규칙 및 설정 변경

`AGENTS.md`에 GitHub 단일 기준, npm과 동기화된 lockfile, `public/images/` 자산 관리, Lovable 의존성 추가 금지 원칙을 추가했다. 기존 설계·콘텐츠·탐색·갤러리·반응형 동작을 보존하고, 편집 전 Git 상태 확인, 기존 사용자 변경 보존, 작은 범위의 변경 및 구현 후 검증을 요구한다. 비밀 값과 비공개 설정의 노출을 금지하고, commit·push·merge·deploy는 명시적 승인 후 진행하도록 규정했다. 같은 `ProjectsSection` 재사용과 라이트박스 전체 탐색 규칙을 유지했다.

| 제거 항목 | 제거 전 용도 |
| --- | --- |
| `lovable-tagger@1.1.11` | `vite.config.ts`의 최상위 import와 development mode 플러그인 등록 |
| `@lovable.dev/vite-plugin-dev-server-bridge@1.3.3` | manifest 및 로컬 lockfile 선언. 저장소 소스·설정에서 등록이나 호출 미발견 |
| `@lovable.dev/vite-plugin-hmr-gate@1.8.3` | manifest 및 로컬 lockfile 선언. 저장소 소스·설정에서 등록이나 호출 미발견 |

Vite는 Tailwind CSS와 React SWC 플러그인만 등록한다. 기본 Vite 기능, `@/` 별칭, 개발 서버 `::` 및 포트 8080은 보존했다. npm scripts, 저장소 설정 및 워크플로 파일에서 Bun 사용을 찾지 못해 `bun.lockb`를 제거했다. npm으로 lockfile을 갱신했고 공통 lockfile 항목에서 버전 변경은 없었다. npm이 불필요해진 전이 항목을 제거하고 Tailwind의 기존 선택적 WASM 패키지 하위 메타데이터를 기록했다.

## 이전 전후 비교

| 항목 | 초기 분석 및 Phase 2 시작 | Phase 2 완료 |
| --- | --- | --- |
| 이미지 | 초기 분석 당시 Lovable 경로 53개, 로컬 후보 6개. Phase 2 시작 시 이미 53개 로컬 연결 완료 | 53개 파일·경로 검증 완료, 활성 Lovable 이미지 URL 0개 |
| Vite | Tailwind, SWC 및 development mode Lovable tagger | Tailwind 및 SWC, 기본 HMR |
| 패키지 관리 | npm/Bun lockfile 공존, HEAD의 npm lockfile에 Lovable 선언 2개 누락 | npm lockfile 단일화, manifest 직접 선언과 동기화됨 |
| 문서 | Lovable 중심 운영 안내와 기존 아키텍처 규칙 | 독립 로컬 개발 및 검증 안내, 추가 개발 규칙 |
| 배포 | 운영 메타데이터에 기존 Lovable 도메인 사용 | 이번 변경 범위에서 운영 도메인 및 배포 설정 편집 없음 |

## 검증 결과

Node.js 24.16.0, npm 11.13.0, Windows에서 검증했다. 현재 소스와 자산, 설정, manifest 및 lockfile을 새 임시 디렉터리에 복사했다. 작업 트리의 `node_modules/`나 `dist/`는 검사에 사용하지 않았다.

| 검사 | 결과 |
| --- | --- |
| `npm ci --no-audit --no-fund` | 통과. 332개 패키지 설치, lockfile 해시 동일 |
| `node node_modules/typescript/bin/tsc --noEmit -p tsconfig.app.json` | 통과 |
| `node node_modules/typescript/bin/tsc --noEmit -p tsconfig.node.json` | 통과 |
| `npm run lint` | exit 1. 변경 전과 동일한 오류 5개·경고 9개. 신규 진단 0개 |
| `npm run build` | 통과. Vite 5.4.21로 `dist/` 생성, 번들에 Lovable 이미지 경로 및 Unsplash 이미지 URL 미포함 |
| Vite 개발 서버 및 HMR | 통과. 동일 Vite 설정을 `createServer`에서 사용해 루프백에서 실행. `/`와 `/style-guide`가 SPA 문서를 반환하고, 이미지 53개가 HTTP 200·올바른 MIME으로 응답했다. 응답과 빌드 복사본이 로컬 원본 바이트와 일치했다. |
| React SWC Fast Refresh | 개발 응답의 Fast Refresh 변환 확인. 격리 복사본의 컴포넌트를 임시 편집해 HMR WebSocket의 `js-update`와 새 모듈 응답을 확인하고 파일을 복원했다. 브라우저에서의 시각 검증과 상태 유지 확인은 수행하지 않았다. |

첫 HMR 검사에서 검증 코드가 Windows의 `/@fs/` 절대 경로를 상대 경로와 그대로 비교해 타임아웃됐다. 경로를 정규화한 뒤 동일한 복사본에서 재실행해 통과했다. `--no-audit`을 사용했으며 의존성 보안 감사는 이번 검증에 포함하지 않았다.

## 수정 파일

- `AGENTS.md` — 기존 내용을 유지하고 개발 규칙 추가
- `README.md` — 독립 로컬 개발, 클린 설치, 검증 및 자산 관리 방법 문서화
- `vite.config.ts` — Lovable tagger import와 등록 제거
- `package.json`, `package-lock.json` — Lovable 패키지 세 개 제거 및 잠금 파일 동기화
- `bun.lockb` — 저장소에서 Bun 실행 경로가 발견되지 않아 제거
- `docs/PHASE_02_MIGRATION_REPORT.md` — 이번 단계의 결과 기록

## 남은 이슈 및 다음 단계

- ESLint 기준선에는 기존 오류 5개와 경고 9개가 있다. 오류는 `src/components/ui/animated-sections-1.tsx:42`, `src/components/ui/command.tsx:24`, `src/components/ui/scroller-1.tsx:273`, `src/components/ui/textarea.tsx:5`, `tailwind.config.ts:136`이다. 별도 작업에서 정리한다.
- 이미지 53개는 아직 미추적 상태다. 향후 승인된 Git 변경에 포함해야 새 checkout과 배포에서 사용할 수 있다.
- 작업 복사본의 기존 `node_modules/`는 그대로 뒀다. 이 작업 트리로 개발을 재개할 때 `npm ci`로 설치본을 새 lockfile과 맞춘다.
- 운영 canonical, Open Graph, Twitter, JSON-LD URL 변경과 Vercel SPA fallback 검증은 후속 단계다. Lovable 관리 화면의 Git 동기화 상태와 도메인 설정은 확인 범위 밖이다.
- 초기 분석에 기록된 테스트 실행 설정 문제는 이번 범위 밖이다. 갤러리의 브라우저 시각·키보드·모바일 회귀는 별도로 점검한다.

DB, 외부 서비스 및 운영 설정 변경과 commit·push·merge·deploy는 수행하지 않았다.
