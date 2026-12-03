# Phase 7A — Vercel 배포 준비 보고서

2026-12-02 · `migration/lovable-exit` · 기준 커밋 `2fa0813`

## 요약

Vercel의 Vite 프리셋, npm 클린 설치, production 빌드 및 SPA rewrite를 저장소에 선언했다. Node.js는 24.x로 지정했다. 운영 URL과 사이트 콘텐츠는 그대로 유지했다. 첫 Preview부터 운영 전환과 롤백까지의 승인 절차는 [배포 가이드](DEPLOYMENT_GUIDE.md)에 정리했다.

## 설정 변경

| 파일 | 변경 |
| --- | --- |
| `vercel.json` | `framework: vite`, `installCommand: npm ci`, `buildCommand: npm run build`, `outputDirectory: dist` 및 SPA rewrite 추가 |
| `package.json`, `package-lock.json` | root `engines.node`를 `24.x`로 맞춤. 직접 의존성 66개와 잠금 패키지 레코드 유지 |
| `docs/DEPLOYMENT_GUIDE.md` | private GitHub 연결, Preview, PR, Production, 릴리스 태그 및 롤백 절차 |
| `docs/PHASE_07A_DEPLOYMENT_PREPARATION_REPORT.md` | 설정 및 로컬 검증 근거 기록 |

Vercel의 공식 Vite SPA 패턴에 따라 페이지 요청을 `/index.html`로 rewrite한다. `/assets`와 `/images` 경로 및 확장자가 있는 파일 요청을 제외해 누락 자산이 SPA 문서로 성공 처리되지 않도록 했다. 확장자 없는 알 수 없는 페이지는 React `NotFound`를 렌더링하며 HTTP 200일 수 있다. 파일 요청은 SPA fallback의 대상에서 제외된다. [Vercel의 Vite SPA 가이드](https://vercel.com/docs/frameworks/frontend/vite) · [Rewrite negative lookahead 및 설정](https://vercel.com/docs/project-configuration/vercel-json#negative-lookahead)

`src/`, Vite 설정, npm scripts에서 앱에 필요한 환경 변수 참조를 찾지 못했다. 클린 설치와 production 빌드는 앱 전용 환경 변수 없이 실행했다. Vercel 인증이나 조직 승인에 필요한 계정 권한은 앱 환경 변수와 별개다. [Vercel Node.js 버전 가이드](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)

## SEO 인벤토리

| 항목 | 확인 내용 |
| --- | --- |
| Canonical | `index.html`의 canonical이 `https://resumemandy.lovable.app/`을 가리킨다. |
| Open Graph | `og:url`이 같은 Lovable URL이다. type, title, description이 있으며 `og:image` 선언은 없다. |
| Twitter | `twitter:url`이 같은 Lovable URL이다. card, title, description이 있으며 `twitter:image` 선언은 없다. |
| JSON-LD | Person의 `url`이 같은 Lovable URL이다. `sameAs`의 프로필 링크는 별도다. |
| Favicon | `public/favicon.ico`가 빌드에 포함된다. `index.html`에 명시적인 `rel="icon"` 선언은 없다. |
| robots.txt | `public/robots.txt`가 빌드에 포함된다. 명시한 크롤러와 wildcard에 `Allow: /`가 있다. Sitemap 선언은 없다. |
| Sitemap | 저장소에서 sitemap 파일을 찾지 못했다. |

Lovable URL 참조 네 곳은 확인된 운영 도메인을 사용자가 제공할 때까지 유지한다. 첫 Preview는 승인된 검토자에게만 공유하며 접근 보호를 확인한다.

## 로컬 검증

Windows, Node.js 24.16.0, npm 11.13.0의 격리된 작업 복사본에서 실행했다.

| 검사 | 결과 |
| --- | --- |
| `npm ci --no-audit --no-fund --prefer-offline --fetch-retries=0` | 통과. 309개 설치, lockfile SHA-256 유지 |
| `node node_modules/typescript/bin/tsc --noEmit -p tsconfig.app.json` | 통과 |
| `node node_modules/typescript/bin/tsc --noEmit -p tsconfig.node.json` | 통과 |
| `npm run lint` | 통과. 오류 0개, 기존 Fast Refresh 경고 8개 |
| `npm test` | 통과. 기존 테스트 1건 성공 |
| `npm run build` | 통과. Vite 5.4.21에서 `dist/` 파일 59개 생성 |
| `git diff --check` | 통과 |
| Vercel rewrite 컴파일 | 임시 폴더에서 `@vercel/routing-utils` 6.6.1로 실제 규칙을 컴파일하고 경로 14건을 검사했다. 프로젝트 manifest에는 검증 도구를 추가하지 않았다. |
| 로컬 HTTP 모델 | 컴파일된 규칙과 정적 파일 우선 처리를 사용해 SPA 요청 6건, 누락 자산의 HTTP 404 9건, 정적 파일 59개의 상태·MIME·파일 바이트를 검증했다. |

Headless Chrome에서 `/style-guide`에 직접 접속해 새 문서로 로드되는 새로고침을 확인했다. 홈과 React NotFound, 1440px 데스크톱 및 390px 모바일의 가로 overflow, 초기 썸네일 3장, 슬라이드 1→50 순환 및 Escape 닫기를 확인했다. 콘솔에는 의도된 NotFound 로그만 있었다. 실제 Vercel Preview, 다른 브라우저와 실기기는 검사하지 않았다. [Phase 6B 빌드 기준선](PHASE_06B_CSS_DEPENDENCY_CLEANUP_REPORT.md)과 CSS·JS 파일명, 크기 및 SHA-256도 일치했다.

## Vercel에서 남은 확인

- 로컬 `main`은 기준 커밋 `824de1b`의 Lovable 버전이다. 첫 Preview는 승인된 `migration/lovable-exit` SHA를 사용하고, `main`에 독립 버전이 들어오기 전에는 GitHub 저장소를 Vercel에 연결하지 않는다.
- 실제 Vercel의 Node·빌드 설정, rewrite 및 정적 MIME·404, 접근 보호는 첫 Preview에서 검증한다. 로컬 라우팅 서버는 동일한 룰과 파일 우선 모델을 사용했으며 Vercel Edge 자체는 실행하지 않았다.
- 운영 도메인 확정, SEO URL 업데이트, Production 빌드 승인 및 릴리스 태그를 완료한다. 실제 도메인 전환은 사용자 승인 이후다.
- 최초 릴리스는 이전 Vercel Production이 없을 수 있으므로 기존 Lovable 운영 경로를 대체 사이트 수락까지 보존한다. 이후 장애에는 사용자가 승인한 적격 이전 배포로 Instant Rollback 후 Git을 정합화한다. [Vercel Instant Rollback](https://vercel.com/docs/instant-rollback)

Vercel 프로젝트 생성·연결, 배포, 도메인 또는 DNS 변경과 Git 스테이징·커밋·푸시·병합·태그 작업은 수행하지 않았다.
