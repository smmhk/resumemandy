# Phase 7E — Major Security Upgrade Report

## 요약

`migration/lovable-exit`의 Phase 7D 작업 트리를 기준으로 React Router, Vite, typescript-eslint 세 그룹의 보안 업데이트를 검증했다. Git 기준 커밋은 `93b2dda`이며 Phase 7C·7D 보고서와 기존 `.gitignore` 변경을 보존했다.

## 변경 범위와 버전 선택

- **React Router.** `src/App.tsx`의 `BrowserRouter`, `Routes`, `Route`와 독립적인 `*` NotFound 경로를 유지했다. 공식 v7 가이드의 Node 20+/React 18+ 조건을 충족한다. `react-router-dom`이 제공하는 v7 호환 재내보내기를 사용해 기존 import를 유지했다. 처음 검사한 `7.18.3`에서 목표였던 CVE-2026-139998가 제거됐지만 별도의 High 2건과 Moderate 1건이 확인되어 격리 환경에서 후보를 되돌렸다. 해당 advisory의 수정 버전인 `7.18.4` 및 `7.18.5`를 포함하는 `7.18.7`을 선택했다. [v7 마이그레이션 가이드](https://reactrouter.com/7.18.3/upgrading/v6), [DOM 호환 API](https://api.reactrouter.com/v7/modules/react-router-dom.html), [7.18.7 릴리스](https://github.com/remix-run/react-router/releases/tag/react-router@7.18.7), [GHSA-2rq8-3rm6-2w8f](https://github.com/advisories/GHSA-2rq8-3rm6-2w8f), [GHSA-qhgm-jj2j-75wj](https://github.com/advisories/GHSA-qhgm-jj2j-75wj), [GHSA-mjj8-rxh9-q8f5](https://github.com/advisories/GHSA-mjj8-rxh9-q8f5)
- **Vite.** 보안 패치를 받는 `6.4` 계열은 기존 Vite 5에서 가장 가까운 지원 계열이다. `6.4.6`의 Node 범위에 프로젝트의 Node 24가 포함되며 기존 React SWC 및 Tailwind Vite 플러그인 peer 범위에서 Vite 6을 허용한다. `vite.config.ts`와 기존 Vercel의 Vite preset, `npm ci`, `npm run build`, `dist` 및 SPA rewrite를 유지했다. Vite 6.4는 보안 유지보수 계열이므로 지원 정책이 변경되면 후속 업그레이드 검토가 필요하다. [Vite 지원 정책](https://vite.dev/releases), [Vite 6 업그레이드 가이드](https://v6.vite.dev/guide/migration), [6.4.6 릴리스](https://github.com/vitejs/vite/releases/tag/v6.4.6), [Vercel Vite](https://vercel.com/docs/frameworks/frontend/vite)
- **typescript-eslint.** `typescript-eslint@8.74.0`은 기존 ESLint 9, TypeScript 5.8 및 Node 24와 호환된다. `@typescript-eslint/typescript-estree`가 선언한 `minimatch ^11.0.1` 범위에서 npm이 선택한 수정 버전을 사용했다. ESLint 계열의 별도 3.x 경로도 검사했다. [typescript-eslint 지원 범위](https://typescript-eslint.io/users/dependency-versions/)

## 보안 감사 비교

| 단계 | 전체 Critical / High / Moderate / 합계 | `--omit=dev` Critical / High / Moderate / 합계 | 고유 GHSA |
| --- | --- | --- | --- |
| Phase 7C (기록값) | 3 / 14 / 3 / 20 | 1 / 4 / 0 / 5 | 76 |
| Phase 7D 재현 | 0 / 2 / 9 / 11 | 0 / 1 / 1 / 2 | 15 |
| 7E Router | 0 / 1 / 8 / 9 | 0 / 0 / 0 / 0 | 11 |
| 7E Router + Vite | 0 / 0 / 7 / 7 | 0 / 0 / 0 / 0 | 2 |
| 7E 최종 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 0 |

Phase 7C 수치는 당시 보고서의 값이다. 나머지는 이번에 실행한 감사 결과다. npm의 합계는 영향을 받은 패키지 수이며, 고유 GHSA는 advisory URL로 중복 제거했다. 후보 `7.18.3`을 제외한 채택 단계에서 새 advisory가 추가되지 않았다. [Phase 7C](./PHASE_07C_SECURITY_AUDIT_REPORT.md), [Phase 7D](./PHASE_07D_SECURITY_REMEDIATION_REPORT.md)

| 해소 그룹 | 해소된 advisory | 영향 범위 |
| --- | --- | --- |
| React Router | [GHSA-wrjc-x8rr-h8h6](https://github.com/advisories/GHSA-wrjc-x8rr-h8h6), [GHSA-337j-9hxr-rhxg](https://github.com/advisories/GHSA-337j-9hxr-rhxg), [GHSA-7m2v-44vx-v55w](https://github.com/advisories/GHSA-7m2v-44vx-v55w), [GHSA-x8j4-g9rr-8j87](https://github.com/advisories/GHSA-x8j4-g9rr-8j87) | 브라우저의 경로 매칭에 쓰는 production 경로와 Router의 다른 사용 모드 |
| Vite / esbuild | [GHSA-67mh-4wv8-2f99](https://github.com/advisories/GHSA-67mh-4wv8-2f99), [GHSA-4w7w-66w2-5vf9](https://github.com/advisories/GHSA-4w7w-66w2-5vf9), [GHSA-v6wh-96g9-6wx3](https://github.com/advisories/GHSA-v6wh-96g9-6wx3), [GHSA-698v-4r3x-3vcv](https://github.com/advisories/GHSA-698v-4r3x-3vcv), [GHSA-r825-w8mm-5pxw](https://github.com/advisories/GHSA-r825-w8mm-5pxw), [GHSA-587h-7wmj-h5pm](https://github.com/advisories/GHSA-587h-7wmj-h5pm), [GHSA-9jrq-w75r-8gcw](https://github.com/advisories/GHSA-9jrq-w75r-8gcw), [GHSA-rq7h-c2jc-7f22](https://github.com/advisories/GHSA-rq7h-c2jc-7f22), [GHSA-fx2h-pf6j-xcff](https://github.com/advisories/GHSA-fx2h-pf6j-xcff) | 개발 서버 및 빌드 도구 경로. 정적 앱을 제공하는 배포에는 개발 서버 프로세스가 포함되지 않는다. |
| minimatch | [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249), [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4) | `typescript-eslint → @typescript-eslint/typescript-estree → minimatch` 및 npm이 집계한 상위 파생 패키지. 개발 도구 glob 경로다. |

**잔여 취약점.** 최종 npm 감사 두 종류 모두 0건이며, 보류하거나 예외 승인을 요청하는 advisory가 없다.

## 의존성 및 lockfile 변경

| 패키지 | Phase 7D | Phase 7E |
| --- | --- | --- |
| `react-router-dom`, `react-router` | 6.30.6 | 7.18.7 |
| `@remix-run/router` | 1.23.4 | v7 의존성 해석에서 제거 |
| `vite` | 5.4.21 | 6.4.6 |
| `esbuild` | 0.21.5 | 0.25.12 |
| `typescript-eslint`, `@typescript-eslint/typescript-estree` | 8.38.0 | 8.74.0 |
| `typescript-estree` 아래의 `minimatch` | 9.0.9 | 11.0.10 |
| ESLint 계열의 별도 `minimatch` | 3.1.5 | 3.1.5 |

- `package.json`의 직접 의존성 범위 세 개를 변경했다. 직접 의존성 수는 production 51개와 development 15개로 총 66개다.
- `package-lock.json`에 Router의 새 `cookie`와 `set-cookie-parser` 경로, Vite의 `tinyglobby`와 esbuild 플랫폼 패키지, typescript-eslint의 새 glob 의존성과 하위 패키지 정리를 반영했다. npm이 변경한 패키지 슬롯의 추가 / 제거 / 버전 변경은 그룹별로 Router 2 / 1 / 2, Vite 8 / 0 / 25, typescript-eslint 3 / 17 / 19다. 루트 항목을 제외한 총 잠금 슬롯은 385 → 386 → 394 → 380이다.
- React / React DOM 18.3.1, TypeScript 5.8.3, ESLint 9.32.0, React SWC 3.11.0, Tailwind Vite 4.1.15, Rollup 4.69.3의 잠금 버전을 유지했다. 기존 의존성 해석을 사용했으며 새 override를 추가하지 않았다.
- Phase 7E가 변경한 파일은 `package.json`, `package-lock.json`, 이 보고서다. 기존 `.gitignore` 변경과 Phase 7C·7D 보고서를 보존했다.

## 그룹별 검증

| 단계 | 격리 `npm ci` | 앱/Node 타입 검사 | ESLint | 테스트 | 빌드 | Whitespace |
| --- | --- | --- | --- | --- | --- | --- |
| Phase 7D 재현 | 통과 | 통과 / 통과 | 0 errors, 8 warnings | 1 통과 | 통과 | 작업 트리 확인 |
| React Router | 통과 | 통과 / 통과 | 0 errors, 동일 경고 8개 | 1 통과 | 통과 | 통과 |
| Vite | 통과 | 통과 / 통과 | 0 errors, 동일 경고 8개 | 1 통과 | 통과 | 통과 |
| typescript-eslint | 통과 | 통과 / 통과 | 0 errors, 동일 경고 8개 | 1 통과 | 통과 | 통과 |

Windows 격리 복사본에서 Node.js `24.16.0`과 npm `11.13.0`을 사용했다. 작업 트리의 추적 파일과 보존 대상 보고서만 복사했다. 각 단계에서 `npm ci`가 lockfile을 변경하지 않았고, audit은 JSON 응답과 종료 코드를 함께 확인했다. 취약점이 남은 단계에서 audit 종료 코드 1은 의도한 결과였다.

```powershell
npm ci --ignore-scripts --no-audit --no-fund --prefer-offline --fetch-retries=0
node node_modules/typescript/bin/tsc --noEmit -p tsconfig.app.json
node node_modules/typescript/bin/tsc --noEmit -p tsconfig.node.json
npm run lint
npm test
npm run build
npm audit --json --fetch-retries=0
npm audit --omit=dev --json --fetch-retries=0
git diff --check
```

그룹별 whitespace 검사는 직전 채택 상태와 새 manifest 및 lockfile에 `git diff --no-index --check`를 적용했다. 최종 작업 트리에는 `git diff --check`를 별도로 실행했다. 기존 Fast Refresh 경고 8개는 이번 의존성 변경과 별개다. 설치는 `--ignore-scripts`로 검증했으며 별도 script allowlist 또는 Vercel 설정을 적용하지 않았다.

## 빌드 비교

| 단계 | JavaScript 파일 · 크기 | CSS 파일 · 크기 |
| --- | --- | --- |
| Phase 7D | `assets/index-C6dhIKRl.js` · 366,990 B | `assets/index-d4Zeawk_.css` · 83,555 B |
| Router 적용 | `assets/index-D2Fnov-t.js` · 384,999 B | `assets/index-d4Zeawk_.css` · 83,555 B |
| Vite 및 최종 | `assets/index-CZ6k0RMF.js` · 386,960 B | `assets/index-B-y8qYdd.css` · 83,540 B |

- 59개 파일을 매 단계 경로, 바이트 수, SHA-256으로 비교했다. Router 적용 후 직전 빌드와 57개가 일치했고, JS와 HTML 참조가 바뀌었다. Vite 적용 후 56개가 일치했고, JS·CSS 및 HTML 참조가 바뀌었다. typescript-eslint 적용 후에는 직전 Vite 빌드와 59개가 모두 일치했다. 최종 결과는 Phase 7D와 정적 파일 56개가 일치하며 웹 이미지 53개를 포함한다.
- 이 보고서를 격리 복사본에 포함해 다시 빌드한 결과, 검증본과 59개 파일의 경로, 바이트 수, SHA-256이 모두 일치했다.
- 최종 JS SHA-256은 `F6B1F9159FC34FF019108E8593D14972E1F9E1DE417027302DAE7C1B7A140573`, CSS SHA-256은 `D9EB27D2EDD65E96B6B9650FFA592BCA9A34C412C3BF4807ADB74A01FFF93C48`이다. CSS의 15바이트 차이는 서식 차이다. PostCSS로 파싱하여 순서, 선택자, at-rule 및 미디어 조건, 속성·값을 비교한 결과 규칙 950개, at-rule 132개, 선언 1,622개가 일치했다. animation·transition·responsive 선언도 이 비교에 포함된다.

## 브라우저 회귀 검사

로컬 Headless Chrome과 loopback HTTP 서버에서 `vercel.json`의 SPA rewrite 및 정적 파일 우선 동작을 모사했다. HMR은 별도의 로컬 Vite 개발 서버에서 검사했다.

| 항목 | 확인 결과 |
| --- | --- |
| 라우팅 | 홈 렌더링, 직접 입력한 `/style-guide`, 새로고침 후 Style Guide 렌더링, 미등록 URL의 React NotFound |
| 데스크톱·모바일 | 1440×900 및 390×844에서 가로 overflow 없음. 대표 제목 CSS 크기 64px 및 44px |
| 테마 | 브라우저 저장소 값을 dark/light로 각각 바꾼 뒤 새로고침으로 테마 적용 및 값 유지 확인. 현재 소스에서 테마 토글 UI 사용처를 찾지 못했다. |
| 탐색·스크롤 | Projects 앵커와 Back to top 스크롤 동작 |
| 갤러리 | 초기 3개, 확장 50개, 축소 3개. Lightbox 50장 모두 디코딩. 좌우 방향키 순환과 Escape 닫기. Mancouver 갤러리 이미지 디코딩 |
| 이미지·정적 파일 | 이미지 53개 전체 HTTP 200, MIME 및 원본 바이트 일치. 화면의 프로필·프로젝트 이미지 디코딩. JS·CSS MIME 및 바이트 일치. 누락된 이미지·JS·CSS는 HTTP 404 |
| 브라우저 콘솔 | 의도한 NotFound 진단 1건. JavaScript 예외, 그 외 console error, 네트워크 오류 각 0건 |
| Vite HMR | 격리 복사본에서 Style Guide 제목 변경이 전체 페이지 reload 없이 반영됐다. 검사 뒤 해당 복사본의 파일을 원복했다. |

모바일 실기기와 실제 Vercel CDN·Preview·Production 동작은 미검증이다.

## 릴리스 판단 및 남은 확인

- 최종 로컬 감사 결과에서 알려진 의존성 취약점에 대한 Production 차단 사유나 예외 승인 요청이 남지 않았다. 자동 감사는 공개 advisory와 해당 lockfile을 대조하므로 미공개 취약점, 배포 플랫폼 차이, npm 설정 또는 빌드 자격 증명 보호까지 보증하지 않는다.
- 실제 Vercel Preview와 Production, Linux의 기본 `npm ci` 동작은 이번 로컬 승인 범위 밖이다. Production 승격은 사용자가 승인한 Preview에서 설치·빌드 로그, 직접 라우트, 정적 MIME·404를 확인하고 감사와 비밀 보호·배포 파일 범위를 재확인한 후 판단한다. Phase 7D의 npm `cache-dir` 및 설치 스크립트 경고는 새 Vercel 로그로 확인한다. 스크립트 허용이 필요하면 실행 내용·권한을 검토한 후 별도로 승인을 받는다.
- Vite 6.4의 보안 지원과 공개 advisory는 정기적으로 점검한다. 7E 변경을 배포하기 전까지 로컬 검증 결과는 기존 Production 산출물에 적용되지 않는다.

## 커밋 및 롤백

- 단일 커밋 예시 `fix(deps): remediate router and build-chain advisories`
- 그룹 분리 시 `fix(deps): upgrade react router to patched v7`, `fix(deps): move vite to supported 6.4`, `fix(deps): update typescript-eslint minimatch chain`
- Phase 7D의 manifest·lockfile을 롤백 기준으로 보존한다. 두 단계가 같은 작업 트리에 있으면 현재 `HEAD`의 파일로 덮어쓰는 방법은 7D 변경도 삭제하므로, 7E diff만 역적용하거나 별도 7E 커밋을 만든 뒤 사용자 승인 하에 해당 커밋만 되돌린다. 그룹 단위 롤백에는 직전 그룹에서 검증된 manifest·lockfile 쌍을 사용한다. `npm ci`, 타입 검사, lint, test, build, 두 audit 및 로컬 회귀 검사를 다시 실행한다.
- Production 롤백이 필요하면 사용자 승인 후 직전 검증 Vercel deployment를 선택한다. 이전 baseline으로 돌아가면 이 보고서에서 해소한 advisory도 복원될 수 있으므로 해당 위험을 다시 평가한다.
