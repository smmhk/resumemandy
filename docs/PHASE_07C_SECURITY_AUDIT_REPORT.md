# Phase 7C — 배포 보안 감사

2026-12-02 · `migration/lovable-exit` · 배포 기준 `93b2dda` · [운영 사이트](https://resumemandy.vercel.app)

## 요약

- npm 전체 감사에서 Critical 3개, High 14개, Moderate 3개로 총 **20개 패키지 항목**을 확인했다. Vercel 빌드 로그의 집계와 일치한다. `--omit=dev` 결과는 **5개**이며, 그중 Router 계열 3개는 동일한 의존 관계에서 집계된다.
- 운영 JavaScript에서 Router 코드가 확인됐다. 특히 declarative route matching에도 적용되는 ReDoS advisory를 우선 검토해야 한다. Swiper와 Lodash는 production 의존성 그래프에 있지만 현재 운영 번들에서 실행된다는 근거는 찾지 못했다.
- `tar`는 Oxide의 바이너리 설치 fallback, `cross-spawn`은 Windows 도구 실행과 관련된 Critical 항목이다. Vite, Rollup, PostCSS도 개발·빌드 환경에서 별도로 우선 관리할 대상이다.
- 운영 HTTP·Chrome 검사에 통과했다. 이미지 53개는 로컬 원본과 바이트가 일치했다. 실제 공개 배포를 대상으로 정상 요청만 사용했다.
- 의존성·스크립트 정책·설정·비밀 파일은 수정하지 않았다. 자동 수정 명령, 설치 및 배포 작업도 실행하지 않았다.

## 감사 기준과 로그 비교

| 명령 | 결과 |
| --- | --- |
| `node --version` | `v24.16.0` |
| `npm --version` | `11.13.0` |
| `npm audit`, `npm audit --json` | 각각 exit 1. Critical 3, High 14, Moderate 3, 총 20 |
| `npm audit --omit=dev`, `npm audit --omit=dev --json` | 각각 exit 1. Critical 1, High 4, 총 5 |

첫 샌드박스 요청은 레지스트리 접근이 차단됐으며 승인된 읽기 전용 요청으로 재실행했다. `HEAD`는 `93b2dda`이고 변경 전후 의존성 파일 diff는 없었다. 감사에 나온 20개 이름의 설치 위치 22개 모두 로컬 manifest 버전이 잠금 버전과 일치했다. npm advisory 시점에 따라 집계는 바뀔 수 있다. Vercel에서 제공된 집계만 비교했으므로 클라우드의 전체 advisory 목록이나 정확한 npm 버전까지 일치하는지는 미확인이다.

`--omit=dev`에 남은 항목은 `swiper`, `lodash`, `react-router-dom`, `react-router`, `@remix-run/router`다. 이 모드는 의존성 분류를 기준으로 하며 번들에 들어갔는지 판단하지 않는다. 전체 감사의 20은 패키지별 최고 심각도 집계다. 아래 부록에는 76개 고유 GHSA가 있으며 하나는 서로 다른 Router 패키지에 적용된다. `react-router-dom`은 독립 advisory 없이 하위 경로의 결과를 상속한다. [npm audit 문서](https://docs.npmjs.com/cli/v11/commands/npm-audit/)

## 패키지별 평가

아래 경로는 lockfile에서 확인한 대표 경로다. 번들 노출은 앱 import 그래프, 실제 운영 JS 및 로컬 빌드 증거를 종합했다. 개별 advisory의 링크와 첫 수정 버전은 부록에 있다. 실행 조건은 문서와 코드로 검토했으며 공격 요청으로 재현하지 않았다.

| 패키지 / 설치 버전 | 최고 등급 · 분류 | 경로·실제 사용·브라우저 노출 | 종합 수정 후보와 변경 위험 |
| --- | --- | --- | --- |
| `@humanfs/node 0.16.6` | Moderate · dev 전이 | `eslint → @humanfs/node`. 린트 파일시스템 도구. 앱 번들 근거 없음. 복사 API와 신뢰하지 않는 symlink 조합에서 경계 밖 파일 복사 가능. | `0.16.8+`, ESLint의 허용 범위 안에서 lock 갱신. 복사 및 lint 경로 확인. 낮음. |
| `@remix-run/router 1.23.0` | High · prod 전이 | `react-router-dom → @remix-run/router`. 배포 JS에 router 표식과 매칭 유틸리티 존재. 위험한 redirect 입력 사용은 미발견. | 단기 `1.23.3+`이 두 advisory를 해결하는 기준. 부모 Router를 함께 갱신한다. v7 전환 시 경로 구조 변경. |
| `ajv 6.12.6` | Moderate · dev 전이 | `eslint → ajv`. 규칙 옵션 schema 검증. 앱 번들 근거 없음. 신뢰하지 않는 검증 데이터와 `$data`를 쓰는 schema가 조건. | `6.14.0+`, ESLint 호환 범위 유지. 낮음. |
| `brace-expansion 1.1.12 / 2.0.2` | High · dev 전이 | `eslint → minimatch → brace-expansion`, `typescript-eslint → @typescript-eslint/typescript-estree → minimatch → brace-expansion`. glob 처리. 앱 번들 근거 없음. | 각각 `1.1.21+`/`2.1.7+`. 부모 제약과 검사 결과로 확정. 낮음~중간. |
| `cross-spawn 7.0.6` | Critical · dev 전이 | `eslint → cross-spawn`. Node에서 외부 프로세스 실행 보조. 앱 번들 근거 없음. Windows batch 실행에 통제되지 않은 인수가 들어갈 때 명령 주입 위험. Linux의 일반 정적 서빙과 분리. | `7.1.0+`, 허용 범위 안에서 lock 갱신 후 Windows 린트·하위 프로세스 검증. 낮음~중간. |
| `esbuild 0.21.5` | Moderate · dev 전이 | `vite → esbuild`. 설정/변환/의존성 최적화에 사용. advisory는 esbuild 자체 serve 동작이며 앱이 이를 직접 실행하는 코드는 미발견. 앱 번들에 도구 자체는 없음. | `0.25.0+`가 해당 advisory 기준. Vite 5의 `^0.21.3`과 호환되지 않으므로 Vite 갱신 경로를 우선. 높음. |
| `flatted 3.3.1` | High · dev 전이 | `eslint → file-entry-cache → flat-cache → flatted`. 린트 캐시 직렬화 경로. 현재 lint script는 `--cache`를 지정하지 않음. 앱 번들 근거 없음. | `3.4.2+`, lock 갱신과 lint 캐시 호환 확인. 낮음. |
| `js-yaml 4.1.1` | High · dev 전이 | `eslint → @eslint/eslintrc → js-yaml`. 레거시 설정 파서 경로. 현재 flat config는 JS. 앱 번들 근거 없음. 신뢰하지 않는 YAML을 파싱하는 빌드·린트 작업에 영향. | `4.3.2+`, ESLint 설정 및 YAML 사용 플러그인 회귀 확인. 낮음~중간. |
| `lodash 4.17.21` | High · prod 전이 | `recharts → lodash`. `src/components/ui/chart.tsx`는 활성 경로 밖. 운영 JS에서 Lodash·Recharts 표식 미발견. 위험 API로 공격자가 통제하는 템플릿·경로를 전달하는 호출은 미확인. | `4.18.0+` lock 갱신을 먼저 검토. 차트 제거는 별도 승인. 차트를 재활성화할 때 검증. 낮음~중간. |
| `minimatch 3.1.2 / 9.0.5` | High · dev 전이 | `eslint → minimatch`, `typescript-eslint → @typescript-eslint/typescript-estree → minimatch`. 린트·TS 파일 glob. 앱 번들 근거 없음. | 3.x는 `3.1.4+`. 9.x의 모든 제시 항목을 해소하려면 `11.0.8+`를 지원하는 상위 graph로 이동 검토. 강제 override 전 API·glob 결과 검증. 중간~높음. |
| `nanoid 3.3.11` | High · dev 전이 | `postcss → nanoid`, Vite도 PostCSS 사용. 도구의 ID 생성 경로. 애플리케이션 자체 ID 호출 없음. 앱 번들 근거 없음. | `3.3.18+` 및 패키지 부모 제약 확인. CSS 출력 비교. 낮음. |
| `picomatch 2.3.1` | High · dev 전이 | `typescript-eslint → @typescript-eslint/typescript-estree → fast-glob → micromatch → picomatch`. 도구의 파일 패턴 처리. 앱 번들 근거 없음. | `2.3.2+`, 타입과 lint 파일 탐색 재검증. 낮음. |
| `postcss 8.5.6` | High · dev 직접 | `postcss` 및 `vite → postcss`. 빌드의 CSS 파서/직렬화. 산출 CSS는 공개되지만 Node 구현은 운영 JS에 들어간 근거 없음. 신뢰하지 않는 CSS·source map 유입이 조건. | `8.5.23+`. 동일 major에서 직접 갱신하고 map 및 CSS 비교. 낮음~중간. |
| `react-router 6.30.1` | High · prod 전이 | `react-router-dom → react-router`. 페이지 매칭 코드가 운영 JS에 있고 실제 URL을 처리한다. SSR hydration이나 데이터 redirect를 사용하는 앱 경로는 미발견. | `7.18.3+` v7 계열, 또는 지원되는 v8에서 `8.3.1+`. 전체 수정 기준으로 v6 patch만으로는 부족. 높음. |
| `react-router-dom 6.30.1` | High · prod 직접, 파생 | `src/App.tsx`, `src/pages/StyleGuide.tsx`, `src/pages/NotFound.tsx`. SPA 라우팅으로 번들 포함. 독립 GHSA 없이 위 두 router 행의 위험을 상속. | `react-router-dom@7.18.3` 후보가 `react-router@7.18.3`을 요구함을 registry에서 확인. React 18/Node 24 조건은 맞지만 major 회귀 검증 필요. 높음. |
| `rollup 4.24.0` | High · dev 전이 | `vite → rollup`. 빌드 출력 생성. 앱에는 도구 미포함. 신뢰하지 않는 빌드 설정·플러그인이 산출 위치에 영향을 주는 경우 빌드 권한으로 파일 쓰기 위험. | `4.59.0+`를 Vite 5 허용 범위에서 우선 검토. 번들·동적 경로 확인. 낮음~중간. |
| `source-map-js 1.2.1` | High · dev 전이 | `postcss → source-map-js`, `@tailwindcss/vite → @tailwindcss/node → source-map-js`. 도구의 source map 처리. 앱 번들 근거 없음. | `1.2.2+`, CSS/map 경로와 clean build 확인. 낮음. |
| `swiper 12.0.3` | Critical · prod 직접 | `src/components/ui/expand-on-hover.tsx`의 CSS imports만 확인. 모듈은 활성 진입점 밖이고 운영 JS에 Swiper 표식은 미발견. 공격자 제어 옵션을 취약 JS 유틸리티가 처리해야 위험. | `12.1.2+`로 동 major 갱신을 먼저 검토. 향후 CSS 제거와 파일 정리는 별도. 낮음~중간. |
| `tar 7.5.2` | Critical · dev 전이 | `@tailwindcss/vite → @tailwindcss/oxide → tar`. Oxide의 네이티브 바이너리 설치 fallback에서 archive 추출. 운영 JS에 추출기 미포함. 설치에서 신뢰하지 않는 archive를 처리할 때 빌드 파일 무결성·가용성에 영향. | 보고된 전체 집합 기준 `8.0.2+`. 현재 Oxide의 `^7.5.1` 범위 밖. 먼저 해당 경로를 제거하거나 수정한 상위 Tailwind 릴리스를 조사. override 단독 적용 위험 높음. |
| `vite 5.4.21` | High · dev 직접 | `npm run dev/build/preview`에서 사용. 일부 `launch-editor` 코드가 Vite Node 산출물에 포함. 정적 운영에 dev server·editor middleware 없음. 로컬 `host: "::"`에서 접근 가능한 개발 서버가 별도 위험. | npm이 `8.4.1` major 후보를 제시. React SWC/Tailwind peer, bundler 전환 및 dev 파일 정책 확인. 단기 loopback과 비밀 없는 개발 환경. 높음. |

## 운영 노출 판단

운영 JS는 367,118 bytes이며 SHA-256은 `A6A9E25F7E377F8D2BD1FEB8712B068AF75A22CF70D75A047EB67135856BCE6B`이다. 로컬 JS 및 Phase 6B 기준선의 바이트 해시와 같다. JS에서 Router 및 `@remix-run/router` 표식을 확인했다. Swiper, Recharts, Lodash, launch-editor 표식은 발견되지 않았고 해당 UI 파일을 현재 앱의 import 경로에서 찾지 못했다. 이 판단은 module-level 노출에 관한 것이며 tree-shaking 이후 각 취약 함수의 포함 여부나 모든 브라우저 상태에 대한 증명은 아니다.

`src/App.tsx`는 `BrowserRouter`와 고정 경로, catch-all을 쓰고 `src/main.tsx`는 CSR을 수행한다. SPA가 실제 방문 URL을 처리하므로 매칭 비용 관련 advisory는 브라우저 가용성에 영향을 줄 수 있다. 반면 신뢰하지 않는 redirect, loader/action, SSR hydration 경로는 현재 앱에서 확인되지 않았다. 운영은 정적 파일을 제공하므로 이 관찰에서 Vercel의 서버 측 Router 실행을 발견하지 못했다. [Router 매칭 advisory](https://github.com/advisories/GHSA-x8j4-g9rr-8j87)

## 빌드 경고와 설치 스크립트

`cache-dir`은 npm에서 인정하는 캐시 설정 이름이 아니다. npm의 키는 `cache`이며 로컬에서는 `npm_config_cache_dir`이 없고 `npm config get cache-dir`도 `undefined`였다. 배포 로그의 환경 키 경고를 Vercel CLI, 빌드 이미지 또는 사용자 설정 중 어디에서 만들었는지는 확인하지 못했다. 후속 작업에서 키 이름과 빌드 로그만 조사하고 실제 주입 경로가 확인된 뒤 변경 여부를 결정한다. [npm config](https://docs.npmjs.com/cli/v11/using-npm/config/)

현재 manifest에 `allowScripts`가 없고 저장소에 추적된 `.npmrc`도 없다. 로컬 npm 11.13.0의 `ignore-scripts`는 `false`, `strict-allow-scripts`는 `undefined`다. npm 11.16.0에서 `allowScripts`의 1단계 정책이 도입됐다. 지원하는 11 계열에서 미검토 경고와 설치 여부는 실제 옵션의 영향을 받으며, npm 12는 기본 차단 정책을 도입했다. 제공된 Vercel 경고만으로 실제 배포의 npm 버전, 옵션, 스크립트 실행 여부는 확정할 수 없다. 나중에 빌드 로그에서 버전과 경고 전문을 확인하고 버전에 맞는 정책을 검토한다. [npm 11 변경 이력](https://docs.npmjs.com/cli/v11/using-npm/changelog/#11160-2026-05-27) · [npm 변경 이력](https://docs.npmjs.com/cli/using-npm/changelog/)

| 패키지 | 확인한 역할 | 현재 빌드에서 필요한 조건 |
| --- | --- | --- |
| `@swc/core 1.13.2` | `postinstall.js`가 native binding을 확인하고 없으면 WASM fallback 설치를 시도한다. React SWC 플러그인과 개발 변환에 필요하다. | 현재 플러그인은 SWC 옵션 없이 등록돼 있으며 플러그인 코드에 기본 production esbuild 경로가 있다. 그래도 플러그인 초기화·개발에서 SWC 로딩을 검증해야 한다. 정상 플랫폼 binding이 있으면 fallback은 필요하지 않을 수 있다. |
| `@tailwindcss/oxide 4.1.14` | Tailwind 스캐너의 native binary. `scripts/install.js`는 현재 플랫폼 패키지가 없는 경우에만 내려받고 `tar`로 추출한다. | 스캐너는 필요하다. 호환 optional binary가 이미 있다면 fallback은 건너뛴다. Linux x64 GNU optional 항목은 lockfile에 있으나 실제 배포에서 선택됐는지는 미확인이다. |
| `esbuild 0.21.5` | Vite 5 설정·변환에 사용하는 바이너리. `install.js`가 바이너리 확인과 실행 경로 준비, 부족한 경우 fallback을 처리한다. | 바이너리는 필요하다. 정상 optional 패키지로 스크립트 없이 실행되는지는 클린 Linux에서 검증해야 한다. 경고 다음에 빌드가 성공했다는 사실만으로 스크립트가 차단됐거나 불필요하다고 판단할 수 없다. |

세 의존성 모두 Linux x64용 optional 바이너리의 잠금 항목을 확인했다. 이번 작업에서는 스크립트 승인 없이 소스만 읽었다. 향후 승인된 자격 증명 없는 클린 Linux 검증에서 먼저 스크립트를 제한한 설치와 빌드·HMR을 비교하고, 필요한 경우에만 특정 버전의 lifecycle을 검토한다.

## 실제 Vercel 운영 확인

| 요청 또는 검사 | 관찰 결과 |
| --- | --- |
| `/`, `/style-guide`, 테스트용 미등록 페이지 | HTTP 200 및 `text/html`. Headless Chrome에서 Style Guide 직접 접속과 새 문서로 새로고침, 미등록 경로의 React NotFound 확인 |
| 운영 JS 및 CSS | HTTP 200, 각각 `application/javascript` 및 `text/css`. JS 367,118 bytes. CSS 93,249 bytes로 Phase 6B의 로컬 CSS 83,732 bytes와 다르며 차이의 원인은 이번 감사에서 확인하지 않음 |
| 공개 이미지 53개 | HTTP 200, 각각 `image/jpeg` 또는 `image/png`. 로컬 파일과 바이트 동일. Chrome에서 홈의 이미지 디코딩 확인 |
| 누락 JPG·JS·CSS | 각각 HTTP 404 및 `text/plain`. SPA HTML로 성공 처리된 사례 없음 |
| `/robots.txt`, `/favicon.ico` | HTTP 200, 각각 `text/plain`, `image/vnd.microsoft.icon` |
| Chrome 콘솔 | React NotFound의 기존 의도된 로그 1건. 예외, 그 외 console error, 네트워크 오류 모두 0건 |

최초 CLI 배포가 `--prod` 없이 Production으로 지정됐다는 것은 사용자 제공 기록이며, 공개 Production 주소가 응답함을 별도로 확인했다. 최초 배포가 Production이 될 수 있다는 Vercel의 현재 가이드와 일치한다. 작업 재개 시 최초 대상과 도메인 할당을 확인하고 Production 승인이 없는 상태에서 최초 배포를 시작하지 않도록 Phase 7A 절차의 수정 여부를 검토한다. 기존 문서는 이번에 수정하지 않았다. [Vercel 배포 사전 점검 가이드](https://github.com/vercel/vercel-plugin/blob/main/commands/deploy.md)

## Git 및 비밀 보호

- `git check-ignore -v`로 `.env.local`과 `.vercel/project.json`이 작업 트리의 새 `.env*`, `.vercel` 규칙에 걸리는 것을 확인했다. 두 줄은 현재 미스테이징 변경이다. 이전의 `*.local`도 `.env.local`을 보호하지만 `.vercel/` 규칙은 이번 작업 트리에만 있다. 추가 주체는 Git diff로 확정할 수 없다. `.env*`는 향후 예시 파일까지 제외할 수 있으므로 필요 시 별도로 정책을 검토한다.
- `git ls-files`에서 `.env*`, `.vercel/**`, `.npmrc`, 흔한 개인 키·credentials 파일명을 찾지 못했다. 저장소의 일반적인 키 패턴에 대한 파일명 전용 검색에서도 출력이 없었다. 전체 Git 이력 내용과 외부 배포 기록은 비밀 감사 범위 밖이다. 로컬 비밀 파일 내용이나 OIDC 값은 읽거나 출력·기록하지 않았다.
- Vercel CLI의 기본 제외 목록은 `.env.local`, `.env.*.local`, `.vercel/`, `node_modules/` 등을 포함한다. Git ignore와 업로드 규칙은 별도로 점검한다. 로컬 `dist/`, 분석 문서, 과거 `.lovable/` 및 asset pointer가 소스 업로드에 포함됐는지는 확인하지 못했다. 다음 배포는 깨끗한 검토 대상 checkout에서 수행하고 필요할 경우 `.vercelignore`를 별도 승인 후 검토한다. [Vercel 기본 제외 목록](https://vercel.com/docs/builds/build-features#ignored-files-and-folders) · [배포 파일 제외](https://vercel.com/docs/deployments/vercel-ignore)

## 권장 적용 순서

1. **우선 — Router와 개발 서버 접근 범위.** 승인 후 `react-router-dom@7.18.3`을 최소 후보로 별도 브랜치에서 평가한다. v6의 `6.30.4`는 일부 redirect 수정만 제공한다. v7 전환에서는 React 18 peer 외에도 링크, history, 직접 라우팅·NotFound, 갤러리 및 모바일 사용을 확인한다. Vite 경고를 해결하기 전에는 개발 서버를 네트워크로 공개하지 않고 루프백을 사용한다.
2. **우선 — 빌드 공급망.** `cross-spawn 7.1.0+`, `rollup 4.59.0+`, `postcss 8.5.23+`, `source-map-js 1.2.2+`, `nanoid 3.3.18+`를 부모가 허용하는 범위에서 우선 평가한다. Tailwind는 `tar 8.0.2+`를 지원하거나 해당 경로를 없앤 상위 릴리스를 조사한다. 현재 Oxide에 tar major를 강제하는 변경은 호환 검증 없이 적용할 수 없다.
3. **별도 변경 — Vite major.** npm의 `vite@8.4.1` 후보는 Node 24와 호환된다. registry에서 Vite 8 peer를 포함한 React SWC 플러그인 4.3.3과 Tailwind Vite 플러그인 4.3.5의 공개 manifest를 확인했다. 현재 구성과 함께 쓸 조합은 미검증이다. Vite 5→8의 번들러 변경, 플러그인, HMR 및 CSS 출력을 독립적으로 검증한다. `npm audit fix --force`를 적용하지 않는다.
4. **다음 — 남은 prod·dev graph.** Swiper `12.1.2+`와 Lodash `4.18.0+`를 다른 기능 변경 없이 평가하고, 린팅 도구의 나머지 전이는 패키지 표를 따른다. npm이 `fixAvailable: true`를 보고해도 모든 하위 advisory의 해결이 보장되지 않으므로 lockfile 및 최종 감사에서 확인한다.
5. **검증과 승인.** 지원하는 Node/npm의 버전과 정책을 고정해 격리된 Windows·Linux에서 `npm ci`, 두 타입 검사, 린트, 테스트, 빌드, 두 audit 모드를 실행한다. 배포는 승인 후 Preview에서 먼저 수행한다. 출력 변경은 파일·MIME·라우팅·갤러리 기준선과 비교하고 기존 정상 Production을 롤백 후보로 유지한다.

취약점 평가는 승인된 정상 요청과 현재 저장소·레지스트리 데이터에 한정했다. 클라우드 빌드의 정확한 npm 설정, 기존 업로드 파일 목록, 운영 로그나 침해 이력은 검증하지 않았다. 실제 수정은 사용자 승인 이후에만 진행한다.

## 부록 — Advisory별 수정 버전

아래는 npm JSON의 패키지별 advisory를 중복 범위만 정리한 77행이다. 등급은 npm 응답 기준이며 CVE가 공개 레코드에 없을 때는 GHSA만 사용했다. 수정 버전은 연결된 GitHub 공식 advisory에서 현재 사용 계열에 관련된 값을 우선 기록했다. 같은 패키지에서 여러 행을 모두 해결할 때의 후보와 호환성 위험은 패키지 표를 따른다.

| 패키지 | 등급 | 공식 advisory / CVE | 관련 입력과 가능한 영향 | Advisory 수정 버전 |
| --- | --- | --- | --- | --- |
| `@humanfs/node` | moderate | [GHSA-p498-v437-472g](https://github.com/advisories/GHSA-p498-v437-472g) · — | recursive copy에 신뢰하지 않는 symlink가 포함되면 복사 범위 이탈 | 0.16.8 |
| `@remix-run/router` | high | [GHSA-2w69-qvjg-hvjx](https://github.com/advisories/GHSA-2w69-qvjg-hvjx) · CVE-2026-22029 | 신뢰하지 않는 redirect 목적지가 취약 router에 들어가면 사용자 브라우저에서 XSS 가능 | 1.23.2 |
| `@remix-run/router` | moderate | [GHSA-2j2x-hqr9-3h42](https://github.com/advisories/GHSA-2j2x-hqr9-3h42) · CVE-2026-40181 | 동일 출처로 간주된 입력을 브라우저가 외부 URL로 해석할 경우 open redirect | 1.23.3 |
| `ajv` | moderate | [GHSA-2g4f-4pwh-qvx6](https://github.com/advisories/GHSA-2g4f-4pwh-qvx6) · CVE-2025-69873 | 동적 `$data` 검증과 공격자 제어 값이 결합할 때 ReDoS | 6.14.0 |
| `brace-expansion` | moderate | [GHSA-f886-m6hf-6m8v](https://github.com/advisories/GHSA-f886-m6hf-6m8v) · CVE-2026-33750 | 제어하지 않은 glob 확장에 과도한 CPU·메모리 사용 또는 정지 | 2.0.3 / 1.1.13 |
| `brace-expansion` | high | [GHSA-3jxr-9vmj-r5cp](https://github.com/advisories/GHSA-3jxr-9vmj-r5cp) · CVE-2026-13149 | 제어하지 않은 glob 확장에 과도한 CPU·메모리 사용 또는 정지 | 1.1.16 / 2.1.2 |
| `brace-expansion` | high | [GHSA-mh99-v99m-4gvg](https://github.com/advisories/GHSA-mh99-v99m-4gvg) · CVE-2026-14257 | 제어하지 않은 glob 확장에 과도한 CPU·메모리 사용 또는 정지 | 2.1.3 / 1.1.17 |
| `brace-expansion` | high | [GHSA-rgw5-rvv9-x895](https://github.com/advisories/GHSA-rgw5-rvv9-x895) · CVE-2026-69152 | 제어하지 않은 glob 확장에 과도한 CPU·메모리 사용 또는 정지 | 1.1.18 / 2.1.4 |
| `brace-expansion` | moderate | [GHSA-q2hr-2g5m-vwhr](https://github.com/advisories/GHSA-q2hr-2g5m-vwhr) · CVE-2026-102277 | 제어하지 않은 glob 확장에 과도한 CPU·메모리 사용 또는 정지 | 2.1.7 / 1.1.21 |
| `brace-expansion` | high | [GHSA-qhr7-859c-m2p7](https://github.com/advisories/GHSA-qhr7-859c-m2p7) · CVE-2026-102278 | 제어하지 않은 중첩 glob을 확장할 때 과도한 재귀로 프로세스 중단 | 2.1.6 / 1.1.20 |
| `brace-expansion` | high | [GHSA-6j4f-fj2g-mc7p](https://github.com/advisories/GHSA-6j4f-fj2g-mc7p) · CVE-2026-102276 | 제어하지 않은 중첩 glob을 확장할 때 과도한 재귀로 프로세스 중단 | 2.1.5 / 1.1.19 |
| `cross-spawn` | critical | [GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m) · CVE-2026-137199 | Windows batch 실행 경로의 인수가 외부 입력일 때 명령 주입 | 7.1.0 |
| `esbuild` | moderate | [GHSA-67mh-4wv8-2f99](https://github.com/advisories/GHSA-67mh-4wv8-2f99) · — | esbuild 자체 serve가 실행되고 브라우저가 접근할 때 타 출처 읽기 가능 | 0.25.0 |
| `flatted` | high | [GHSA-25h7-pfq9-p65f](https://github.com/advisories/GHSA-25h7-pfq9-p65f) · CVE-2026-32141 | 신뢰하지 않는 깊은 직렬화 데이터를 revive할 때 스택·가용성 문제 | 3.4.0 |
| `flatted` | high | [GHSA-rf6f-7fwh-wjgh](https://github.com/advisories/GHSA-rf6f-7fwh-wjgh) · CVE-2026-33228 | 신뢰하지 않는 직렬화 입력을 파싱할 때 prototype 오염 | 3.4.2 |
| `js-yaml` | moderate | [GHSA-h67p-54hq-rp68](https://github.com/advisories/GHSA-h67p-54hq-rp68) · CVE-2026-53550 | 신뢰하지 않는 YAML merge를 파싱할 때 CPU DoS | 4.2.0 |
| `js-yaml` | high | [GHSA-52cp-r559-cp3m](https://github.com/advisories/GHSA-52cp-r559-cp3m) · CVE-2026-59869 | 신뢰하지 않는 YAML merge를 파싱할 때 CPU DoS | 4.3.0 |
| `js-yaml` | high | [GHSA-5p4m-2wfm-xmqj](https://github.com/advisories/GHSA-5p4m-2wfm-xmqj) · — | 신뢰하지 않는 YAML의 ordered-map 처리에서 파싱 CPU DoS | 4.3.1 |
| `js-yaml` | high | [GHSA-2883-xcg3-v3hh](https://github.com/advisories/GHSA-2883-xcg3-v3hh) · CVE-2026-84375 | 신뢰하지 않는 YAML merge를 파싱할 때 CPU DoS | 4.3.2 |
| `lodash` | high | [GHSA-r5fr-rjxr-66jc](https://github.com/advisories/GHSA-r5fr-rjxr-66jc) · CVE-2026-4800 | `_.template`의 import 키가 외부 제어일 때 코드 주입 | 4.18.0 |
| `lodash` | moderate | [GHSA-xxjr-mmjv-4gpg](https://github.com/advisories/GHSA-xxjr-mmjv-4gpg) · CVE-2025-13465 | 객체 삭제 API에 신뢰하지 않는 property path를 전달할 때 prototype 오염 | 4.17.23 |
| `minimatch` | high | [GHSA-3ppc-4f35-3m26](https://github.com/advisories/GHSA-3ppc-4f35-3m26) · CVE-2026-26996 | 신뢰하지 않는 glob 매칭에서 과도한 CPU 사용·ReDoS 가능 | 9.0.6 / 3.1.3 |
| `minimatch` | high | [GHSA-7r86-cg39-jmmj](https://github.com/advisories/GHSA-7r86-cg39-jmmj) · CVE-2026-27903 | 신뢰하지 않는 glob 매칭에서 과도한 CPU 사용·ReDoS 가능 | 9.0.7 / 3.1.3 |
| `minimatch` | high | [GHSA-23c5-xmqv-rm74](https://github.com/advisories/GHSA-23c5-xmqv-rm74) · CVE-2026-27904 | 신뢰하지 않는 glob 매칭에서 과도한 CPU 사용·ReDoS 가능 | 9.0.7 / 3.1.4 |
| `minimatch` | moderate | [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249) · CVE-2026-118764 | 신뢰하지 않는 glob 매칭에서 과도한 CPU 사용·ReDoS 가능 | 11.0.1 |
| `minimatch` | moderate | [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4) · CVE-2026-140006 | 신뢰하지 않는 패턴을 literal로 취급하는 경우 경로가 의도와 다르게 매칭 | 11.0.8 |
| `nanoid` | high | [GHSA-28wg-ghj8-5hjv](https://github.com/advisories/GHSA-28wg-ghj8-5hjv) · CVE-2026-67214 | 일부 non-secure 생성기에 검증되지 않은 음수 크기를 전달할 때 정지 | 3.3.16 |
| `nanoid` | high | [GHSA-2v37-7h3g-55p8](https://github.com/advisories/GHSA-2v37-7h3g-55p8) · CVE-2026-67213 | 커스텀 생성기에 유효하지 않은 크기를 전달할 때 정지 | 3.3.18 |
| `nanoid` | high | [GHSA-xwg4-73v4-xw9w](https://github.com/advisories/GHSA-xwg4-73v4-xw9w) · CVE-2026-73086 | 비정상 크기 입력의 산술 처리로 ID 생성 또는 가용성 손상 가능 | 3.3.12 |
| `picomatch` | moderate | [GHSA-3v7f-55p6-f55p](https://github.com/advisories/GHSA-3v7f-55p6-f55p) · CVE-2026-33672 | 신뢰하지 않는 POSIX glob 패턴에서 의도와 다른 경로 매칭 | 2.3.2 |
| `picomatch` | high | [GHSA-c2c7-rcm5-vvqj](https://github.com/advisories/GHSA-c2c7-rcm5-vvqj) · CVE-2026-33671 | 신뢰하지 않는 glob 매칭에서 과도한 CPU 사용·ReDoS 가능 | 2.3.2 |
| `postcss` | moderate | [GHSA-qx2v-qp2m-jg93](https://github.com/advisories/GHSA-qx2v-qp2m-jg93) · CVE-2026-41305 | 신뢰하지 않는 CSS를 직렬화해 인라인 style로 삽입할 때 XSS | 8.5.10 |
| `postcss` | high | [GHSA-6g55-p6wh-862q](https://github.com/advisories/GHSA-6g55-p6wh-862q) · CVE-2026-45623 | 외부 제어 CSS의 source map 참조를 빌드가 따라갈 때 파일 공개 | 8.5.12 |
| `postcss` | moderate | [GHSA-fxqj-rqcc-2cmp](https://github.com/advisories/GHSA-fxqj-rqcc-2cmp) · CVE-2026-69153 | 입력 파일 위치를 지정하지 않은 CSS 파싱에서 외부 제어 source map 참조로 파일 공개 | 8.5.23 |
| `postcss` | high | [GHSA-r28c-9q8g-f849](https://github.com/advisories/GHSA-r28c-9q8g-f849) · CVE-2026-73646 | 외부 제어 source map 경로의 자동 로드로 로컬 map 파일 공개 | 8.5.18 |
| `react-router` | moderate | [GHSA-9jcx-v3wj-wh4m](https://github.com/advisories/GHSA-9jcx-v3wj-wh4m) · CVE-2025-68470 | 신뢰하지 않는 링크 또는 탐색 경로를 router에 넘길 때 외부 redirect | 6.30.2 / 7.9.6 |
| `react-router` | moderate | [GHSA-wrjc-x8rr-h8h6](https://github.com/advisories/GHSA-wrjc-x8rr-h8h6) · CVE-2026-53669 | 신뢰하지 않는 링크·탐색 입력에서 경로 정규화 차이로 외부 redirect | 7.18.0 |
| `react-router` | moderate | [GHSA-337j-9hxr-rhxg](https://github.com/advisories/GHSA-337j-9hxr-rhxg) · CVE-2026-53666 | 외부 제어 SSR hydration 오류 데이터를 역직렬화할 때 생성자 호출 가능. 이 앱의 정적 CSR 경로에서는 미확인 | 7.18.0 |
| `react-router` | moderate | [GHSA-2j2x-hqr9-3h42](https://github.com/advisories/GHSA-2j2x-hqr9-3h42) · CVE-2026-40181 | 동일 출처로 간주된 입력을 브라우저가 외부 URL로 해석할 경우 open redirect | 7.14.1 / 6.30.4 |
| `react-router` | moderate | [GHSA-7m2v-44vx-v55w](https://github.com/advisories/GHSA-7m2v-44vx-v55w) · CVE-2026-139997 | 신뢰하지 않는 데이터 router redirect 목적지에서 제어문자 처리 차이로 외부 redirect | 7.18.3 / 8.3.1 |
| `react-router` | high | [GHSA-x8j4-g9rr-8j87](https://github.com/advisories/GHSA-x8j4-g9rr-8j87) · CVE-2026-139998 | 라우터가 비용이 큰 외부 URL 경로를 매칭할 때 CPU DoS. 앱은 브라우저에서 경로를 매칭 | 7.18.3 / 8.3.1 |
| `rollup` | high | [GHSA-mw96-cpmx-2vgc](https://github.com/advisories/GHSA-mw96-cpmx-2vgc) · CVE-2026-27606 | 신뢰하지 않는 빌드 입력이나 플러그인이 출력 경로에 영향을 줄 때 파일 쓰기 | 4.59.0 |
| `source-map-js` | high | [GHSA-68fv-2mgg-jv7q](https://github.com/advisories/GHSA-68fv-2mgg-jv7q) · CVE-2026-93749 | 신뢰하지 않는 indexed source map을 파싱할 때 CPU DoS | 1.2.2 |
| `swiper` | critical | [GHSA-hmx5-qpq5-p643](https://github.com/advisories/GHSA-hmx5-qpq5-p643) · CVE-2026-27212 | 신뢰하지 않는 옵션을 Swiper JavaScript 객체 병합에 넘길 때 prototype 오염 | 12.1.2 |
| `tar` | high | [GHSA-34x7-hfp2-rc4v](https://github.com/advisories/GHSA-34x7-hfp2-rc4v) · CVE-2026-24842 | 신뢰하지 않는 archive의 링크·경로를 추출할 때 파일 경계 이탈이나 파일 변경 가능 | 7.5.7 |
| `tar` | high | [GHSA-8qq5-rm4j-mr97](https://github.com/advisories/GHSA-8qq5-rm4j-mr97) · CVE-2026-23745 | 신뢰하지 않는 archive의 링크·경로를 추출할 때 파일 경계 이탈이나 파일 변경 가능 | 7.5.3 |
| `tar` | high | [GHSA-83g3-92jg-28cx](https://github.com/advisories/GHSA-83g3-92jg-28cx) · CVE-2026-26960 | 신뢰하지 않는 archive의 링크·경로를 추출할 때 파일 경계 이탈이나 파일 변경 가능 | 7.5.8 |
| `tar` | high | [GHSA-qffp-2rhf-9h96](https://github.com/advisories/GHSA-qffp-2rhf-9h96) · CVE-2026-29786 | 신뢰하지 않는 archive의 링크·경로를 추출할 때 파일 경계 이탈이나 파일 변경 가능 | 7.5.10 |
| `tar` | high | [GHSA-9ppj-qmqm-q256](https://github.com/advisories/GHSA-9ppj-qmqm-q256) · CVE-2026-31802 | 신뢰하지 않는 archive의 링크·경로를 추출할 때 파일 경계 이탈이나 파일 변경 가능 | 7.5.11 |
| `tar` | high | [GHSA-r6q2-hw4h-h46w](https://github.com/advisories/GHSA-r6q2-hw4h-h46w) · CVE-2026-23950 | macOS APFS에서 신뢰하지 않는 archive를 병렬 추출할 때 경로 충돌로 파일 경계 훼손 가능 | 7.5.4 |
| `tar` | moderate | [GHSA-vmf3-w455-68vh](https://github.com/advisories/GHSA-vmf3-w455-68vh) · CVE-2026-53655 | 신뢰하지 않는 archive 메타데이터의 파서 해석 차이로 엔트리 은닉·경로 또는 속성 변조 가능 | 7.5.16 |
| `tar` | moderate | [GHSA-w8wr-v893-vjvp](https://github.com/advisories/GHSA-w8wr-v893-vjvp) · CVE-2026-59871 | 외부 archive의 잘못된 path·크기 필드 처리로 파싱·추출 작업이 중단될 수 있음 | 7.5.18 |
| `tar` | critical | [GHSA-23hp-3jrh-7fpw](https://github.com/advisories/GHSA-23hp-3jrh-7fpw) · CVE-2026-59873 | 외부 archive 입력의 처리 비용이 커져 메모리·CPU 또는 스택이 고갈될 수 있음 | 7.5.19 |
| `tar` | high | [GHSA-8x88-c5mf-7j5w](https://github.com/advisories/GHSA-8x88-c5mf-7j5w) · CVE-2026-59874 | 신뢰하지 않는 archive를 갱신할 때 루프에 갇혀 작업이 정지할 수 있음 | 7.5.18 |
| `tar` | moderate | [GHSA-gvwx-54wh-qm9j](https://github.com/advisories/GHSA-gvwx-54wh-qm9j) · CVE-2026-59875 | 외부 archive의 잘못된 path·크기 필드 처리로 파싱·추출 작업이 중단될 수 있음 | 7.5.17 |
| `tar` | high | [GHSA-r292-9mhp-454m](https://github.com/advisories/GHSA-r292-9mhp-454m) · CVE-2026-73566 | 외부 archive 입력의 처리 비용이 커져 메모리·CPU 또는 스택이 고갈될 수 있음 | 7.5.21 |
| `tar` | high | [GHSA-mhqm-9wj8-w7r4](https://github.com/advisories/GHSA-mhqm-9wj8-w7r4) · CVE-2026-140244 | 신뢰하지 않는 archive의 링크·경로를 추출할 때 파일 경계 이탈이나 파일 변경 가능 | 8.0.0 |
| `tar` | high | [GHSA-hqgx-p3r3-2cfg](https://github.com/advisories/GHSA-hqgx-p3r3-2cfg) · CVE-2026-140246 | 신뢰하지 않는 archive의 링크·경로를 추출할 때 파일 경계 이탈이나 파일 변경 가능 | 8.0.0 |
| `tar` | high | [GHSA-gvrf-jx37-rjv5](https://github.com/advisories/GHSA-gvrf-jx37-rjv5) · CVE-2026-140247 | 신뢰하지 않는 archive의 링크·경로를 추출할 때 파일 경계 이탈이나 파일 변경 가능 | 8.0.0 |
| `tar` | high | [GHSA-wpwg-r92p-fjjh](https://github.com/advisories/GHSA-wpwg-r92p-fjjh) · CVE-2026-140234 | 외부 archive의 잘못된 path·크기 필드 처리로 파싱·추출 작업이 중단될 수 있음 | 8.0.0 |
| `tar` | high | [GHSA-rgjp-p5j7-w36x](https://github.com/advisories/GHSA-rgjp-p5j7-w36x) · CVE-2026-140235 | 신뢰하지 않는 archive 메타데이터의 파서 해석 차이로 엔트리 은닉·경로 또는 속성 변조 가능 | 8.0.0 |
| `tar` | high | [GHSA-qv2w-fc3h-pm27](https://github.com/advisories/GHSA-qv2w-fc3h-pm27) · CVE-2026-140236 | 신뢰하지 않는 archive 메타데이터의 파서 해석 차이로 엔트리 은닉·경로 또는 속성 변조 가능 | 8.0.0 |
| `tar` | moderate | [GHSA-p96f-8xj2-g85p](https://github.com/advisories/GHSA-p96f-8xj2-g85p) · CVE-2026-140237 | 신뢰하지 않는 archive 메타데이터의 파서 해석 차이로 엔트리 은닉·경로 또는 속성 변조 가능 | 8.0.0 |
| `tar` | high | [GHSA-mpg7-vg3p-wc3m](https://github.com/advisories/GHSA-mpg7-vg3p-wc3m) · CVE-2026-140238 | 신뢰하지 않는 archive 메타데이터의 파서 해석 차이로 엔트리 은닉·경로 또는 속성 변조 가능 | 8.0.0 |
| `tar` | high | [GHSA-ffhw-4r4q-5cwv](https://github.com/advisories/GHSA-ffhw-4r4q-5cwv) · CVE-2026-140239 | 신뢰하지 않는 archive의 링크·경로를 추출할 때 파일 경계 이탈이나 파일 변경 가능 | 8.0.0 |
| `tar` | high | [GHSA-7c32-79xj-j3jp](https://github.com/advisories/GHSA-7c32-79xj-j3jp) · CVE-2026-140240 | 외부 archive 입력의 처리 비용이 커져 메모리·CPU 또는 스택이 고갈될 수 있음 | 8.0.2 |
| `tar` | high | [GHSA-ph3c-p786-j4rp](https://github.com/advisories/GHSA-ph3c-p786-j4rp) · CVE-2026-140242 | 신뢰하지 않는 archive를 다시 작성할 때 엔트리 손실 또는 프로세스 중단 가능 | 7.5.24 |
| `tar` | high | [GHSA-xm6h-2993-3ch9](https://github.com/advisories/GHSA-xm6h-2993-3ch9) · CVE-2026-140230 | 외부 archive 입력의 처리 비용이 커져 메모리·CPU 또는 스택이 고갈될 수 있음 | 8.0.0 |
| `tar` | high | [GHSA-9hmx-4f52-v64x](https://github.com/advisories/GHSA-9hmx-4f52-v64x) · CVE-2026-140231 | 외부 archive 입력의 처리 비용이 커져 메모리·CPU 또는 스택이 고갈될 수 있음 | 8.0.0 |
| `vite` | moderate | [GHSA-4w7w-66w2-5vf9](https://github.com/advisories/GHSA-4w7w-66w2-5vf9) · CVE-2026-39365 | 접근 가능한 Vite dev server에서 변환된 의존성 map 요청 처리 중 파일 공개 가능 | Vite 6.4.2 / 7.3.2 / 8.0.5 |
| `vite` | moderate | [GHSA-v6wh-96g9-6wx3](https://github.com/advisories/GHSA-v6wh-96g9-6wx3) · CVE-2026-53632 | Windows에서 editor 요청이 신뢰하지 않는 네트워크 경로를 처리할 때 인증 해시 공개 가능 | launch-editor 2.14.1 |
| `vite` | moderate | [GHSA-698v-4r3x-3vcv](https://github.com/advisories/GHSA-698v-4r3x-3vcv) · CVE-2026-112943 | Windows editor 실행 경로에 외부 인수가 도달하면 셸 인수 처리 오류로 명령 주입 가능 | launch-editor 2.14.2 |
| `vite` | moderate | [GHSA-r825-w8mm-5pxw](https://github.com/advisories/GHSA-r825-w8mm-5pxw) · CVE-2026-112944 | 일부 editor에서 외부 파일 인수가 옵션으로 해석될 때 명령 실행 가능 | launch-editor 2.14.2 |
| `vite` | high | [GHSA-587h-7wmj-h5pm](https://github.com/advisories/GHSA-587h-7wmj-h5pm) · CVE-2026-112942 | Windows editor 요청의 파일 검사 우회로 인수 주입 위험이 확대 | launch-editor 2.14.2 / Vite 6.4.4, 7.3.7, 8.3.3 계열 |
| `vite` | low | [GHSA-9jrq-w75r-8gcw](https://github.com/advisories/GHSA-9jrq-w75r-8gcw) · CVE-2026-112945 | Vite custom middleware 및 inline module 조건에서 외부 출처 스크립트 실행 가능. 현재 SPA에는 해당 middleware 미발견 | Vite 6.4.4 / 7.3.7 / 8.1.6 / 8.2.4 / 8.3.3 |
| `vite` | moderate | [GHSA-rq7h-c2jc-7f22](https://github.com/advisories/GHSA-rq7h-c2jc-7f22) · CVE-2026-112946 | 특정 비Windows 프로젝트 경로 조건에서 dev server가 허용 범위 밖 파일 제공 가능 | Vite 6.4.4 / 7.3.7 / 8.1.6 / 8.2.4 / 8.3.3 |
| `vite` | moderate | [GHSA-fx2h-pf6j-xcff](https://github.com/advisories/GHSA-fx2h-pf6j-xcff) · CVE-2026-53571 | 네트워크에 노출된 Windows dev server와 특정 파일시스템 조건에서 차단 파일 공개 가능 | Vite 6.4.3 / 7.3.5 / 8.0.16 |
