# Phase 8C — Final Release Candidate Report

## 요약

`migration/lovable-exit`의 `4eb0c53`을 기준으로 Lovable favicon을 승인된 **Data Professional** 디자인으로 교체했다. 로컬 빌드의 변경은 favicon 파일과 HTML 선언에 한정됐다. 두 npm 감사에서 취약점은 0건이었다. 최종 Production 승격은 배포 증거, 실제 Preview 검증 및 사용자 승인을 기다린다.

## 구현 및 변경 파일

| 파일 | 변경 |
| --- | --- |
| `public/favicon.svg` | 기존 작업 트리의 승인 디자인에서 둥근 사각형 `#184C48`, 흰색 M, 민트색 `#9DE4CD`의 오름차순 막대 두 개를 유지했다. Arial Bold 윤곽을 벡터 path로 옮겨 클라이언트의 폰트에 의존하지 않는다. |
| `public/favicon.ico` | 기존 Lovable 아이콘 파일을 16×16, 32×32, 48×48 PNG 프레임이 들어 있는 새 ICO로 교체했다. |
| `public/apple-touch-icon.png` | SVG의 동일 좌표와 색상으로 렌더링한 180×180 PNG를 추가했다. |
| `index.html` | ICO fallback, 확장 가능한 SVG 및 Apple touch icon을 각각 선언했다. 선언이 가리키는 세 파일은 모두 새 디자인이다. |
| `docs/PHASE_08C_FINAL_RELEASE_CANDIDATE_REPORT.md` | 구현과 검증 결과 및 이후 승인 항목을 기록했다. |

현지 설치된 Windows `System.Drawing`으로 SVG의 도형과 윤곽을 4배 크기로 그리고 각 해상도로 축소했다. 검증용 변환 스크립트와 비교 이미지는 저장소 밖에서만 사용했다. 기존 Phase 8B 보고서, 앱 소스, 갤러리 이미지, 배포 설정, 의존성 및 favicon과 무관한 SEO 메타데이터는 보존했다.

## 로컬 검증

로컬 작업 폴더의 기존 설치본은 Vite 5였으므로, manifest와 lockfile의 SHA-256이 일치하는 Phase 8A 격리 설치본(Vite 6.4.6, Node 24.16.0, npm 11.13.0)을 사용했다.

| 검사 | 결과 |
| --- | --- |
| `node node_modules/typescript/bin/tsc --noEmit -p tsconfig.app.json`, `tsconfig.node.json` | 둘 다 통과 |
| `npm run lint` | 오류 0건, 기존 Fast Refresh 경고 8건 |
| `npm test` | 1건 통과 |
| `npm run build` | 통과. 산출물 59개 → 61개. 기존 57개는 경로, 크기 및 SHA-256이 동일했고, 기존 `index.html`과 `favicon.ico` 갱신 및 SVG와 Apple 아이콘 2개 추가만 확인했다. |
| `npm audit`, `npm audit --omit=dev` | 설치를 변경하지 않는 `--package-lock-only --ignore-scripts --fetch-retries=0`로 실행, 각각 0건 |
| `git diff --check` | 통과. 새 SVG와 Markdown도 별도로 확인 |
| 아이콘 파일·작은 크기 | SVG XML 검증, ICO 디렉터리와 각 PNG 프레임 및 Apple PNG 실디코딩, 크기와 모서리 투명도 확인. 16px와 32px에서 흰 M과 두 막대를 확인했다. |
| 실제 Vite HTTP·Chrome 탭 | loopback Vite Preview에서 HTTP 200과 응답 바이트 원본 일치. ICO는 `image/x-icon`, SVG는 `image/svg+xml`, Apple touch icon은 `image/png`. Chrome의 탭 검색 목록에서 로컬 탭의 새 M 아이콘과 기존 Preview 탭의 이전 아이콘을 확인했다. |
| 브라우저 회귀 | 새 로컬 빌드의 홈, Style Guide 직접 진입과 새로고침, React NotFound, 모바일·데스크톱, 스크롤, 기존 SEO, 초기 썸네일 3개, 50장 확장·원복 및 lightbox 전 장 디코딩을 확인했다. 방향키로 1↔50 순환 및 Escape 닫기와 로컬 이미지 53개의 전체 응답 바이트도 확인했다. |
| 보조 HMR·콘솔 | 첫 보조 HMR 검사는 공유 설치본을 연결한 임시 서버에서 시간 초과됐다. 임시 서버의 연결 경로 허용과 캐시 경로를 조정해 다시 실행했고 전체 페이지를 새로고침하지 않고 변경이 반영됐다. 깨끗한 로컬 Chrome의 의도한 NotFound 로그 1건 외 예외·콘솔 오류·네트워크 오류는 각각 0건이었다. |

## Phase 8B 후속 조사

기존 보호 Preview의 근거는 [Phase 8B 보고서](PHASE_08B_PREVIEW_ACCEPTANCE_REPORT.md)에 있다. 이번 단계에서는 로컬 후보만 재검증했다.

| 항목 | 조사 결과 및 필요한 확인 |
| --- | --- |
| 배포 SHA | `4eb0c53`은 로컬 기준으로 확인됐다. 기존 Preview의 CLI 및 로그에는 배포 SHA가 표시되지 않았고, HTML의 일치는 직접 배포 증거에 해당하지 않는다. 기존 Preview라도 권한이 있는 Vercel Dashboard의 원본 배포 기록으로 직접 대조할 수 있다. 새 favicon 후보는 승인된 새 Preview에서 SHA 대조가 필요하다. |
| 이미지 바이트 및 MIME | 새 로컬 빌드의 기존 이미지 53개는 원본 및 Phase 8A SHA-256과 일치하고 브라우저 검사에서 응답을 확인했다. 기존 Preview에는 Network의 53개 응답 기록이 있다. 실제 Vercel 응답 바이트의 SHA-256과 정확한 Content-Type은 기존 로그인 세션에서 계속 확인할 수 있으며, 8C favicon의 CDN 검증은 새 Preview가 있어야 가능하다. |
| 클라우드 CSS | 기존 Vercel Preview의 `index-Djxlh78K.css`는 93.06 kB, Phase 8A 및 8C 로컬 `index-B-y8qYdd.css`는 83.54 kB이며 로컬 두 빌드는 SHA-256까지 동일하다. 따라서 favicon 변경으로 발생한 차이는 아니다. Tailwind는 자동 탐색 범위의 텍스트에서 클래스 후보를 수집하므로 실제 업로드 파일 집합과 빌드 루트는 비교 대상이다. 클라우드 CSS 원본 및 정확한 업로드 집합이 없어 원인과 규칙별 결과는 미확인이다. 기존 인증 브라우저에서 CSS 원본을 확보해 동일 SHA 빌드와 선택자·선언을 비교한 뒤 승격 여부를 판단한다. [Tailwind 소스 탐색 문서](https://tailwindcss.com/docs/detecting-classes-in-source-files) |
| 콘솔 | 기존 Preview의 비동기 listener 오류가 앱 코드에서 발생했다는 근거는 현재 없다. 소스에서 관련 확장 메시지 listener를 찾지 못했고, 임시 프로필을 쓴 로컬 빌드로 비교했다. 기존 Preview에는 Vercel Toolbar와 브라우저 확장이 있어 발생 주체를 분리하려면 인증을 유지한 깨끗한 브라우저에서 다시 확인해야 한다. `placeholder.svg` preload는 `index.html`에 있으며 앱 소스의 직접 참조는 확인되지 않았다. 이번 범위에서는 수정하지 않았다. |
| 테마 | 기존 앱은 초기 로딩 때 `portfolio-ui-theme` 저장값 또는 시스템 설정을 읽는다. 앱의 테마 전환 버튼이나 `setTheme` 호출부는 찾지 못했다. 로컬 브라우저에서 dark/light 저장값을 바꾼 뒤 새로고침하여 테마 적용 및 유지를 확인했다. 화면 내 전환 버튼 검증은 해당하지 않으며 기존 보호 Preview의 저장값과 OS 모드 확인은 가능하다. |
| 50장 lightbox·키보드 | 로컬에서 50장을 순서대로 열어 디코딩하고 양방향 경계 순환과 Escape를 확인했다. 기존 Preview에서는 50개 썸네일과 Escape까지 확인된 상태다. 기존 인증 세션에서 전체 탐색을 완료할 수 있으며 새 후보에서도 반복한다. |

## 릴리스 게이트와 수동 승인

- 로컬 두 감사에서 현재 공개 advisory 0건이며 이번 변경에서 추가로 수용할 High/Critical 위험은 확인되지 않았다. Vercel Authentication 설정을 보존했다.
- 새 Preview에서 승인 SHA, Vercel 캐시 상태와 기본 설치, ICO·SVG·PNG의 실제 MIME과 바이트, 새 Chrome 탭 아이콘 및 캐시 이후 표시를 확인한다. 8B의 CDN 바이트·MIME, 클라우드 CSS 차이와 콘솔 오류는 기능 영향 평가 전까지 보류 상태다.
- 모바일 실기기의 터치 탐색과 홈 화면 아이콘 적용, 공개 이미지 내용, favicon 브랜딩은 사용자 확인 사항이다. 확인과 별도 배포 승인 후에만 Production smoke test와 `v1.0.0` 릴리스 기록을 진행한다.

권장 커밋 메시지 `fix(branding): replace Lovable favicon with personal branding`
