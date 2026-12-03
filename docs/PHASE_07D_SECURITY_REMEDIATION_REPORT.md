# Phase 7D — 보안 취약점 개선 보고서

2026-12-02 · `migration/lovable-exit` · 배포 및 작업 기준 `93b2dda`

## 요약

승인 범위의 호환 가능한 보안 수정만 적용했다. **전체 npm 감사는 20개에서 11개**, production 분류 감사는 5개에서 2개로 줄었다. Critical은 3개에서 0개가 됐다. Router 6 계열에서 수정 가능한 redirect 문제를 처리했고, Tailwind patch를 통해 Oxide의 취약한 `tar` 경로를 제거했다. 남은 Router High와 Vite High는 major 전환 승인 또는 명시적 릴리스 위험 수용이 필요하다.

[Phase 7C 감사](PHASE_07C_SECURITY_AUDIT_REPORT.md), 현재 registry, GitHub 공식 advisory를 대조했다. 기존 `.gitignore` 변경과 Phase 7C 보고서를 보존했다. 애플리케이션·이미지·운영 URL·배포 설정이나 비밀 파일은 편집하지 않았다.

## 감사 전후

숫자는 npm이 집계한 패키지 항목이다. 하위 경로를 공유하는 부모 항목도 별도로 집계된다. `npm audit --json`과 `npm audit --omit=dev --json`의 severity를 비교했으며, 최종 표의 잔여 항목은 정상적인 취약점 발견을 뜻하는 exit 1 결과다.

| 단계 | 전체 Critical / High / Moderate / 합계 | `--omit=dev` Critical / High / Moderate / 합계 |
| --- | --- | --- |
| 기준선 | 3 / 14 / 3 / 20 | 1 / 4 / 0 / 5 |
| 1. Router 6.30.4·Swiper·Lodash | 2 / 11 / 4 / 17 | 0 / 1 / 1 / 2 |
| 2. 빌드·린트 전이 패치 | 0 / 2 / 9 / 11 | 0 / 1 / 1 / 2 |
| 3. 최종 Router 6.30.6 | 0 / 2 / 9 / 11 | 0 / 1 / 1 / 2 |

고유 GHSA는 76개에서 15개로 줄었다. 중간 단계의 `react-router-dom@6.30.4`에서는 baseline의 6.30.1에는 해당하지 않던 XSS advisory를 발견했다. 영향을 받는 6.30.2~6.30.5를 최종 후보에서 제외하고 수정 버전 6.30.6으로 갱신했다. 최종 감사에서는 이 advisory가 사라졌으며 기준선 대비 신규 GHSA가 없었다. [공식 Router advisory](https://github.com/advisories/GHSA-jjmj-jmhj-qwj2)

## 갱신한 의존성

| 목적 | 이전 → 최종 | 근거 및 호환성 |
| --- | --- | --- |
| Router 직접 및 전이 | `react-router-dom`, `react-router` 6.30.1 → 6.30.6. `@remix-run/router` 1.23.0 → 1.23.4 | 같은 Router 6 계열 patch. 외부 redirect 및 XSS 일부 수정. 브라우저 경로 매칭 High는 남음. |
| Swiper, Lodash | `swiper` 12.0.3 → 12.1.2. `lodash` 4.17.21 → 4.18.1 | 기존 direct/전이 관계를 유지했다. 두 항목은 현재 활성 페이지의 번들 경로 밖이므로 설치 그래프 개선이 주된 효과다. |
| Tailwind 공급망 | `@tailwindcss/vite`, `@tailwindcss/node`, `@tailwindcss/oxide` 4.1.14 → 4.1.15 | Vite 5를 지원하는 patch. Oxide의 `tar` 의존성과 설치 fallback이 없어졌다. `tar@8` override 또는 직접 추가 없이 lockfile의 `tar@7.5.2`와 불필요해진 하위 항목을 제거했다. |
| CSS·번들 도구 | `postcss` 8.5.6 → 8.5.23, `rollup` 4.24.0 → 4.69.3, `source-map-js` 1.2.1 → 1.3.0, `nanoid` 3.3.11 → 3.3.20 | 기존 부모 제약이 허용하는 범위에서 update. source map 및 출력 차이를 검사했다. |
| 린트 및 파일 매칭 전이 | `cross-spawn` 7.0.6 → 7.1.2, `@humanfs/node` 0.16.6 → 0.16.8, `ajv` 6.12.6 → 6.15.0, `flatted` 3.3.1 → 3.5.1, `js-yaml` 4.1.1 → 4.3.2, `picomatch` 2.3.1 → 2.3.2 | 기존 선언 범위에서 Windows 프로세스 실행, 복사, YAML, 캐시, 패턴 경로의 advisory에 대응. |
| Glob 전이 | `brace-expansion` 1.1.12/2.0.2 → 1.1.22/2.1.8, `minimatch` 3.1.2/9.0.5 → 3.1.5/9.0.9 | 양쪽 기존 major 유지. 9.x에 수정판이 없는 두 advisory는 남음. |

`package.json`의 버전 선언 변경은 `react-router-dom`, `swiper`, `@tailwindcss/vite`, `postcss` 네 개다. 직접 의존성 수는 66개다. npm이 platform 바이너리 항목과 부모의 하위 graph를 함께 갱신했다. Tailwind 내부가 요구하는 4.1.15가 루트에 hoist되면서 선언을 유지한 `tailwindcss`도 잠금 위치 기준 4.0.0 → 4.1.15로 바뀌었고, 중복 CSS compiler 항목은 줄었다. 기존 동일 lockfile 위치의 버전 갱신 59개에 major 변경은 없었다. 관련 전이·플랫폼 위치는 21개 제거, 24개 추가됐다. 지원 범위를 벗어나는 override는 추가하지 않았다.

## 해소된 advisory

기준선과 최종 감사 JSON에 나타난 패키지별 advisory를 비교했다. 같은 GHSA가 여러 패키지에 적용되면 각 행에 표시한다. 중간 버전에만 해당했던 GHSA-jjmj-jmhj-qwj2는 6.30.6에서 별도로 해소했다.

| 패키지 | 최종 감사에서 해소된 공식 advisory |
| --- | --- |
| `@humanfs/node` | [GHSA-p498-v437-472g](https://github.com/advisories/GHSA-p498-v437-472g) |
| `@remix-run/router` | [GHSA-2w69-qvjg-hvjx](https://github.com/advisories/GHSA-2w69-qvjg-hvjx), [GHSA-2j2x-hqr9-3h42](https://github.com/advisories/GHSA-2j2x-hqr9-3h42) |
| `ajv` | [GHSA-2g4f-4pwh-qvx6](https://github.com/advisories/GHSA-2g4f-4pwh-qvx6) |
| `brace-expansion` | [GHSA-f886-m6hf-6m8v](https://github.com/advisories/GHSA-f886-m6hf-6m8v), [GHSA-3jxr-9vmj-r5cp](https://github.com/advisories/GHSA-3jxr-9vmj-r5cp), [GHSA-mh99-v99m-4gvg](https://github.com/advisories/GHSA-mh99-v99m-4gvg), [GHSA-rgw5-rvv9-x895](https://github.com/advisories/GHSA-rgw5-rvv9-x895), [GHSA-q2hr-2g5m-vwhr](https://github.com/advisories/GHSA-q2hr-2g5m-vwhr), [GHSA-qhr7-859c-m2p7](https://github.com/advisories/GHSA-qhr7-859c-m2p7), [GHSA-6j4f-fj2g-mc7p](https://github.com/advisories/GHSA-6j4f-fj2g-mc7p) |
| `cross-spawn` | [GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m) |
| `flatted` | [GHSA-25h7-pfq9-p65f](https://github.com/advisories/GHSA-25h7-pfq9-p65f), [GHSA-rf6f-7fwh-wjgh](https://github.com/advisories/GHSA-rf6f-7fwh-wjgh) |
| `js-yaml` | [GHSA-h67p-54hq-rp68](https://github.com/advisories/GHSA-h67p-54hq-rp68), [GHSA-52cp-r559-cp3m](https://github.com/advisories/GHSA-52cp-r559-cp3m), [GHSA-5p4m-2wfm-xmqj](https://github.com/advisories/GHSA-5p4m-2wfm-xmqj), [GHSA-2883-xcg3-v3hh](https://github.com/advisories/GHSA-2883-xcg3-v3hh) |
| `lodash` | [GHSA-r5fr-rjxr-66jc](https://github.com/advisories/GHSA-r5fr-rjxr-66jc), [GHSA-xxjr-mmjv-4gpg](https://github.com/advisories/GHSA-xxjr-mmjv-4gpg) |
| `minimatch` | [GHSA-3ppc-4f35-3m26](https://github.com/advisories/GHSA-3ppc-4f35-3m26), [GHSA-7r86-cg39-jmmj](https://github.com/advisories/GHSA-7r86-cg39-jmmj), [GHSA-23c5-xmqv-rm74](https://github.com/advisories/GHSA-23c5-xmqv-rm74) |
| `nanoid` | [GHSA-28wg-ghj8-5hjv](https://github.com/advisories/GHSA-28wg-ghj8-5hjv), [GHSA-2v37-7h3g-55p8](https://github.com/advisories/GHSA-2v37-7h3g-55p8), [GHSA-xwg4-73v4-xw9w](https://github.com/advisories/GHSA-xwg4-73v4-xw9w) |
| `picomatch` | [GHSA-3v7f-55p6-f55p](https://github.com/advisories/GHSA-3v7f-55p6-f55p), [GHSA-c2c7-rcm5-vvqj](https://github.com/advisories/GHSA-c2c7-rcm5-vvqj) |
| `postcss` | [GHSA-qx2v-qp2m-jg93](https://github.com/advisories/GHSA-qx2v-qp2m-jg93), [GHSA-6g55-p6wh-862q](https://github.com/advisories/GHSA-6g55-p6wh-862q), [GHSA-fxqj-rqcc-2cmp](https://github.com/advisories/GHSA-fxqj-rqcc-2cmp), [GHSA-r28c-9q8g-f849](https://github.com/advisories/GHSA-r28c-9q8g-f849) |
| `react-router` | [GHSA-9jcx-v3wj-wh4m](https://github.com/advisories/GHSA-9jcx-v3wj-wh4m), [GHSA-2j2x-hqr9-3h42](https://github.com/advisories/GHSA-2j2x-hqr9-3h42) |
| `rollup` | [GHSA-mw96-cpmx-2vgc](https://github.com/advisories/GHSA-mw96-cpmx-2vgc) |
| `source-map-js` | [GHSA-68fv-2mgg-jv7q](https://github.com/advisories/GHSA-68fv-2mgg-jv7q) |
| `swiper` | [GHSA-hmx5-qpq5-p643](https://github.com/advisories/GHSA-hmx5-qpq5-p643) |
| `tar` | [GHSA-34x7-hfp2-rc4v](https://github.com/advisories/GHSA-34x7-hfp2-rc4v), [GHSA-8qq5-rm4j-mr97](https://github.com/advisories/GHSA-8qq5-rm4j-mr97), [GHSA-83g3-92jg-28cx](https://github.com/advisories/GHSA-83g3-92jg-28cx), [GHSA-qffp-2rhf-9h96](https://github.com/advisories/GHSA-qffp-2rhf-9h96), [GHSA-9ppj-qmqm-q256](https://github.com/advisories/GHSA-9ppj-qmqm-q256), [GHSA-r6q2-hw4h-h46w](https://github.com/advisories/GHSA-r6q2-hw4h-h46w), [GHSA-vmf3-w455-68vh](https://github.com/advisories/GHSA-vmf3-w455-68vh), [GHSA-w8wr-v893-vjvp](https://github.com/advisories/GHSA-w8wr-v893-vjvp), [GHSA-23hp-3jrh-7fpw](https://github.com/advisories/GHSA-23hp-3jrh-7fpw), [GHSA-8x88-c5mf-7j5w](https://github.com/advisories/GHSA-8x88-c5mf-7j5w), [GHSA-gvwx-54wh-qm9j](https://github.com/advisories/GHSA-gvwx-54wh-qm9j), [GHSA-r292-9mhp-454m](https://github.com/advisories/GHSA-r292-9mhp-454m), [GHSA-mhqm-9wj8-w7r4](https://github.com/advisories/GHSA-mhqm-9wj8-w7r4), [GHSA-hqgx-p3r3-2cfg](https://github.com/advisories/GHSA-hqgx-p3r3-2cfg), [GHSA-gvrf-jx37-rjv5](https://github.com/advisories/GHSA-gvrf-jx37-rjv5), [GHSA-wpwg-r92p-fjjh](https://github.com/advisories/GHSA-wpwg-r92p-fjjh), [GHSA-rgjp-p5j7-w36x](https://github.com/advisories/GHSA-rgjp-p5j7-w36x), [GHSA-qv2w-fc3h-pm27](https://github.com/advisories/GHSA-qv2w-fc3h-pm27), [GHSA-p96f-8xj2-g85p](https://github.com/advisories/GHSA-p96f-8xj2-g85p), [GHSA-mpg7-vg3p-wc3m](https://github.com/advisories/GHSA-mpg7-vg3p-wc3m), [GHSA-ffhw-4r4q-5cwv](https://github.com/advisories/GHSA-ffhw-4r4q-5cwv), [GHSA-7c32-79xj-j3jp](https://github.com/advisories/GHSA-7c32-79xj-j3jp), [GHSA-ph3c-p786-j4rp](https://github.com/advisories/GHSA-ph3c-p786-j4rp), [GHSA-xm6h-2993-3ch9](https://github.com/advisories/GHSA-xm6h-2993-3ch9), [GHSA-9hmx-4f52-v64x](https://github.com/advisories/GHSA-9hmx-4f52-v64x) |

## 남은 취약점과 릴리스 판단

| 최종 패키지 및 등급 | Advisory / 실제 노출 | 보류 이유, 완화 및 릴리스 판단 |
| --- | --- | --- |
| `react-router 6.30.6` High, `react-router-dom 6.30.6` Moderate (상위 파생 항목) | [GHSA-wrjc-x8rr-h8h6](https://github.com/advisories/GHSA-wrjc-x8rr-h8h6), [GHSA-337j-9hxr-rhxg](https://github.com/advisories/GHSA-337j-9hxr-rhxg), [GHSA-7m2v-44vx-v55w](https://github.com/advisories/GHSA-7m2v-44vx-v55w), [GHSA-x8j4-g9rr-8j87](https://github.com/advisories/GHSA-x8j4-g9rr-8j87). 공개 브라우저는 실제 URL을 매칭하므로 ReDoS 위험이 있다. 앱에서 사용자 입력 redirect 및 SSR hydration 경로를 발견하지 않았다. | 현재 v6 patch만으로 완전 해소 불가. `react-router-dom@7.18.3+`의 라우트·히스토리·링크 호환성을 검증한다. 정적 Vercel Edge를 건드리지 않고도 브라우저에서 남는 위험이므로 새 Production 승격 시 해결 또는 명시적 위험 수용이 필요. |
| `vite 5.4.21` High, `esbuild 0.21.5` Moderate | [GHSA-4w7w-66w2-5vf9](https://github.com/advisories/GHSA-4w7w-66w2-5vf9), [GHSA-v6wh-96g9-6wx3](https://github.com/advisories/GHSA-v6wh-96g9-6wx3), [GHSA-698v-4r3x-3vcv](https://github.com/advisories/GHSA-698v-4r3x-3vcv), [GHSA-r825-w8mm-5pxw](https://github.com/advisories/GHSA-r825-w8mm-5pxw), [GHSA-587h-7wmj-h5pm](https://github.com/advisories/GHSA-587h-7wmj-h5pm), [GHSA-9jrq-w75r-8gcw](https://github.com/advisories/GHSA-9jrq-w75r-8gcw), [GHSA-rq7h-c2jc-7f22](https://github.com/advisories/GHSA-rq7h-c2jc-7f22), [GHSA-fx2h-pf6j-xcff](https://github.com/advisories/GHSA-fx2h-pf6j-xcff); [GHSA-67mh-4wv8-2f99](https://github.com/advisories/GHSA-67mh-4wv8-2f99). Vite dev/편집기 middleware 또는 esbuild 자체 serve 조건의 위험이며 정적 운영 번들에 도구는 포함되지 않는다. | Vite 5에 맞는 완전 수정 경로를 찾지 못했다. `vite@8.4.1`을 후보로 React SWC와 Tailwind peer를 함께 확인한다. 승인 전에는 개발 서버를 loopback에만 사용하고 신뢰하지 않는 저장소·브라우저와 분리한다. 이 조건을 지키는 정적 릴리스에는 독립 차단 사유로 보지 않으나, 네트워크 공개 개발 환경에는 사용하지 않는다. |
| `minimatch 9.0.9` Moderate 및 `typescript-eslint`, `@typescript-eslint/{eslint-plugin,parser,type-utils,typescript-estree,utils}` 8.38.0 Moderate (상위 파생 항목) | [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249), [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4). TS/ESLint glob 조건의 Node 전이이며 브라우저가 사용하지 않는다. 3.x 위치는 이 잔여 범위에 들어가지 않는다. | 9.x 해소판 미확인. 공식 수정 기준을 함께 충족하는 `11.0.8+`가 필요하다. registry에서 상위 후보 `typescript-eslint@8.74.0 → typescript-estree@8.74.0 → minimatch ^11.0.1`을 확인했다. 전이 major 승인 후 실제 잠금 버전과 lint 파일 선택을 검증한다. 검증된 소스와 패턴만 사용하고, 정적 Production 승격의 독립 차단 사유로 보지 않는다. |

Moderate가 3개에서 9개로 증가한 것은 npm이 남은 minimatch 경로의 상위 TypeScript ESLint 패키지까지 파생 항목으로 집계하기 때문이다. 최종 JSON에서 기준선에 없던 고유 GHSA는 발견되지 않았다.

실제 운영 사이트에는 이번 패치를 배포하지 않았다. 로컬 결과는 검토와 별도 승인된 Preview의 후보이며, **Router의 브라우저 High가 남아 있으므로 새 Production 승격 전에 major 전환 또는 명시적 위험 수용을 권장**한다. 배포 시점에는 Linux 설치·빌드 및 Preview에서 자산·라우팅 회귀를 다시 확인한다.

## 검증 결과

Windows의 격리 복사본에서 Node.js 24.16.0, npm 11.13.0으로 실행했다. 기준선과 각 변경 그룹에서 `npm ci --ignore-scripts --no-audit --no-fund --prefer-offline --fetch-retries=0`, 앱·Node 설정의 TypeScript 검사(`node node_modules/typescript/bin/tsc --noEmit -p tsconfig.app.json`, `node node_modules/typescript/bin/tsc --noEmit -p tsconfig.node.json`), `npm run lint`, `npm test`, `npm run build`를 통과했다. ESLint 오류 0개 및 기존 경고 8개, 단위 테스트 1건 통과가 유지됐다. 그룹별 manifest/lockfile 공백 검사를 실행했고 최종 `git diff --check`도 통과했다.

| 빌드 | CSS 파일 / bytes / SHA-256 | JS 파일 / bytes / SHA-256 |
| --- | --- | --- |
| 기준선 | `assets/index-Ci_KuF1v.css` / 83,732 / `531A1C2CCC78ECB503B02EB7FDD86CF57591967C06AC50E6996AC5DF462CB05A` | `assets/index-Di9Mxdkg.js` / 367,118 / `A6A9E25F7E377F8D2BD1FEB8712B068AF75A22CF70D75A047EB67135856BCE6B` |
| 그룹 1 | `assets/index-Ci_KuF1v.css` / 83,732 / `531A1C2CCC78ECB503B02EB7FDD86CF57591967C06AC50E6996AC5DF462CB05A` | `assets/index-CmJbX5ij.js` / 367,328 / `BB27FF153E090C78820A16A41FD1F8A239543E321969CF3A29AB7D91CB0A1C06` |
| 그룹 2 | `assets/index-d4Zeawk_.css` / 83,555 / `3FF6F963F8430C37BA14009E2F27E6890BCC9946C26272A8AA9022E99D6B063F` | `assets/index-D8H-srfn.js` / 367,183 / `BFCC819DBC12C9F3DD9D4E1D836E391DFBB0D7CAC01F6ABAC157911C503518F7` |
| 최종 | `assets/index-d4Zeawk_.css` / 83,555 / `3FF6F963F8430C37BA14009E2F27E6890BCC9946C26272A8AA9022E99D6B063F` | `assets/index-C6dhIKRl.js` / 366,990 / `3BA5746648894DEAD40E0206F54DDDD66839FB57F11094ECDA933D452307A156` |

기준선과 최종 빌드 모두 파일 59개다. JS·CSS의 해시 파일명과 이를 참조하는 `index.html`만 달라졌고, 다른 56개 파일은 상대 경로와 SHA-256이 일치했다. 그룹 1에서는 Router 변경과 함께 JS만 바뀌었다. 그룹 2의 Rollup·Tailwind 갱신 뒤 JS/CSS가 바뀌었고, 최종 Router patch에서는 JS만 추가로 바뀌었다. CSS 파싱 비교에서 고유 selector-context/선언 조합이 1,621→1,617개로 바뀌었다. 변경은 기본 폰트 feature·variation 변수와 body line-height 기본 규칙 제거, placeholder 지원 조건 추가, WebKit 날짜 입력 indicator 기본값이다. `src/index.css`에서 정의한 본문 line-height는 그대로이며 로컬 브라우저에서 활성 페이지의 타이포그래피와 레이아웃을 검증했다.

## 로컬 브라우저 회귀

로컬 SPA rewrite 모델에서 Headless Chrome으로 그룹 2와 최종 빌드를 확인했다. 홈·Style Guide·React NotFound가 렌더링됐고, 직접 입력한 `/style-guide`와 새 문서 새로고침을 확인했다. 데스크톱 1440×900과 모바일 390×844에서 가로 overflow가 없고 기준 제목 크기 64px/44px가 유지됐다. 로컬 저장소에 dark/light 값을 각각 설정해 reload 후 테마 적용과 값 유지 여부를 확인했다. 전용 테마 버튼과 OS 실기기는 검사하지 않았다.

앵커 이동·Back to Top, 초기 썸네일 3장, 전체 50장 펼치기·접기, 라이트박스 50장 디코딩, ArrowLeft/ArrowRight 순환, Escape 닫기와 Mancouver 갤러리를 확인했다. 외부 HTTPS 링크 15개가 렌더링됐고 새 탭 링크의 `noopener`를 확인했다. 외부 목적지 가용성은 검사하지 않았다. 로컬 HTTP에서 이미지 53개 및 JS·CSS가 원본 바이트와 일치하고 MIME이 올바르며, 누락 자산은 404를 반환했다. 의도된 NotFound 콘솔 로그 1건 외 런타임 예외, console error, 로컬·외부 네트워크 오류는 없었다. 이번 결과는 로컬 검증이며 새 Vercel Preview나 배포 검증이 아니다.

## 설치 경고와 승인 요청

- **`cache-dir`** — Phase 7C에서 로컬 재현이 없었고 npm의 유효 키는 `cache`다. Vercel의 유입 경로와 실제 npm 버전은 미확인이다. 배포 설정은 건드리지 않았다. [npm 설정 문서](https://docs.npmjs.com/cli/v11/using-npm/config/)
- **`@swc/core`와 `esbuild`** — 현재 버전을 유지했다. 정상 native optional package가 있는 Windows 격리 환경에서 lifecycle을 차단해도 검사가 통과했다. 배포 Linux에서 스크립트가 필요한지 확정하지 않았다.
- **`@tailwindcss/oxide`** — 4.1.15에서 해당 postinstall 및 tar 경로가 제거됐다. 플랫폼에 맞는 optional 바이너리는 계속 필요하다.
- **`allowScripts`** — 로컬 npm 11.13.0에는 이후 npm 11.16에서 도입한 정책을 전제로 할 수 없다. 현재 `package.json`의 policy 또는 Vercel 설치 명령 수정은 필요하다는 근거가 없다. cloud npm 버전 확인과 승인된 Linux 재검증 후 별도 판단한다. 스크립트는 승인하지 않았다. [npm 11 변경 이력](https://docs.npmjs.com/cli/v11/using-npm/changelog/#11160-2026-05-27)
- **남은 승인** — (1) `react-router-dom` v7의 `7.18.3+` 호환성 작업, (2) Vite를 수정된 major와 호환 플러그인 조합으로 이전하는 작업, (3) `typescript-eslint@8.74.0`의 `minimatch@11.0.8+` 해석을 검증하는 전이 major 변경을 각각 승인받는다.

## 변경 파일 및 커밋 메시지

- `package.json`, `package-lock.json` — 호환되는 보안 패치 및 관련 전이 graph 갱신
- `docs/PHASE_07D_SECURITY_REMEDIATION_REPORT.md` — 근거, 검증 결과 및 남은 승인 항목

추천 커밋 메시지 `fix(deps): apply compatible security patches`

기존 미스테이징 변경과 문서를 보존했다. 스테이징, 커밋, 푸시, 병합, 태그 또는 배포는 수행하지 않았다.
