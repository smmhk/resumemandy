# Phase 8D — Final Preview Acceptance and Release Gate

## 결론

Vercel Dashboard에서 최종 Preview의 소스가 `95ba413`과 일치함을 확인했다. CDN 이미지 53개와 새 favicon 3종은 Git 작업 트리의 원본과 SHA-256이 일치했다. 라이트박스 50장과 키보드 동작을 실제 Preview에서 검증했고, 클라우드 빌드 감사에서 취약점은 0건이었다. **PR 검토는 진행할 수 있다. Production 승격 전에는 복구 경로와 실행 담당자를 확정하고, 이전에 남긴 수동 확인 항목에 사용자 승인을 받아야 한다.** CSS 차이와 콘솔 후속 판정은 아래에 기록했다.

## 최종 배포

| 항목 | 확인 결과 |
| --- | --- |
| Deployment ID | `dpl_Ao9mpTtZBZGMFGAdcVuzqJEZBtGU`. Dashboard 상세와 Preview HTML의 Vercel Toolbar 식별자가 일치했다. |
| URL 및 상태 | [최종 Preview](https://resumemandy-ko5odu28a-smmhk.vercel.app/) · Dashboard `Preview`, `Ready` |
| 소스 | Dashboard의 Source에 `migration/lovable-exit`와 CLI 배포가 표시됐다. 연결된 Git commit URL의 전체 SHA가 로컬 `HEAD`의 `95ba4138b13986613b79ec2bfcd4043ab8ac3713`과 일치했다. 배포된 HTML과 CDN 자산도 직접 대조했다. |
| 빌드 | Vercel Build Logs에서 캐시 생략, `npm ci`, 294개 설치, 295개 감사, **0 vulnerabilities**, Vite 6.4.6 확인. Dashboard 표시 시간은 15초다. 사용자 제공 18초의 집계 기준은 확인하지 못했다. |
| 배포 증거 | [Vercel Deployment Details와 Build Logs](https://vercel.com/smmhk/resumemandy/Ao9mpTtZBZGMFGAdcVuzqJEZBtGU) |

## 실제 Preview 검증

기존 인증 Chrome에서 DevTools의 캐시 비활성화와 `Export HAR (sanitized)`를 사용했다. 비교에는 지정 도메인의 HTTP 200 응답 본문과 `Content-Type`만 사용했다. 두 차례 캡처를 합쳐 53개 전부를 확인했다. 정제 HAR 및 CSS 사본은 비교용 임시 파일로 저장소 밖에만 작성했다.

| 항목 | 결과 |
| --- | --- |
| 기존 이미지 53개 | HTTP 200 본문의 SHA-256이 `public/images/`의 해당 원본과 53/53 일치. 정확한 헤더는 JPEG 50개 `image/jpeg`, PNG 3개 `image/png`. |
| Data Professional favicon | 실제 Chrome 탭에서 새 M 아이콘을 확인했다. SVG 467 B(`image/svg+xml`), ICO 3,365 B(`image/vnd.microsoft.icon`), Apple touch PNG 4,980 B(`image/png))는 HTTP 200이며 모두 로컬 원본과 SHA-256 일치. PNG는 Chrome에서 180×180으로 표시됐다. 16/32/48px ICO 프레임의 로컬 디코딩은 Phase 8C에서 확인했다. |
| SPA | 홈, `/style-guide` 직접 진입과 새로고침, 미등록 확장자 없는 경로의 React 404 화면 확인. 해당 React 문서의 HTTP 상태는 따로 추출하지 않았다. |
| 누락 자산 | 누락 JPG, JS, CSS 직접 요청이 각각 Vercel `404: NOT_FOUND` 문서로 표시됐다. |
| JS·CSS 및 SEO | 번들 HTTP 200. JS `application/javascript; charset=utf-8`, CSS `text/css; charset=utf-8`. Canonical, `og:url`, `twitter:url`, JSON-LD `url`은 모두 `https://resumemandy.vercel.app/`. Twitter `summary`와 세 favicon 선언 확인. |
| 갤러리 | 초기 썸네일 3개 및 50개 펼치기 확인. 펼치기 전 1번에서 라이트박스를 열어 Left로 50, Right로 1에 도달한 뒤 실제 대화상자의 슬라이드 번호 1–50을 전부 확인했다. Escape로 닫혔다. |
| 테마 | Preview에서 DevTools로 시스템 색상 모드를 dark로 에뮬레이션하고 다시 로드한 뒤 실제 `html.dark`를 확인했다. 관찰한 홈 배경은 밝은 색을 유지했다. light 복귀·저장값 지속성은 이번 Preview 검증에서 완료하지 못했다. 앱 내 토글이 없고 Phase 8C의 로컬 저장값 테스트가 통과했다는 점과 구분한다. |
| 콘솔 | 정상 홈에서 `placeholder.svg` 미사용 preload 경고를 앱 HTML에 연결했다. 의도적으로 실행한 누락 요청 및 React NotFound와 별개다. 초기 콘솔 요약에 오류 1건이 있었으나 발생 본문을 확보하지 못했다. 후속 홈 캡처에서는 오류 본문이 보이지 않았다. Vercel Toolbar와 확장 프로그램이 활성화된 세션이었고, 인증 오류·확장·앱 중 원인을 확정할 수 없다. |

브라우저 도구가 Windows에서 현재 URL을 충분히 확실하게 식별하지 못해 마지막 테마 검사에서 중단했다. 추가 브라우저 접근이나 설정 변경은 진행하지 않았다.

## 클라우드 CSS 차이

인증 Chrome으로 내려받은 CSS 원본을 Phase 8C 로컬 빌드와 PostCSS로 파싱했다. 상위 at-rule 경로, 선택자, 속성·값 및 important 플래그를 대조했다.

| 항목 | 결과 |
| --- | --- |
| 크기와 파일명 | 로컬 `index-B-y8qYdd.css` 83,540 B, 최종 Preview `index-Djxlh78K.css` 93,057 B. 차이 9,517 B. 8B와 8D는 동일한 클라우드 CSS·JS 파일명을 참조한다. |
| 클라우드 SHA-256 | `185ae22efd151bdb26d0c4f3958ea7d59387baf1217581687955c2811ddd7d31` |
| 구조적 차이 | 선언을 담은 경로 81개 추가, 제거 0개. 추가는 utility 경로 76개와 `@property` 경로 5개다. 공통 경로 중 변경 1개는 properties 층의 호환성 fallback에 터치 동작 및 구분선 방향 custom property 기본값 5개를 더한 것이다. 기존 선언값 교체는 확인되지 않았다. |
| 평가 | favicon 변경 전부터 존재한 Tailwind 출력 차이다. 공통 규칙은 대부분 일치하고 실제 Preview의 홈·라우팅·갤러리 회귀를 확인했다. 클래스 추출 입력 범위 또는 빌드 환경 차이는 가능성이 있으나, 정확한 입력 파일 집합과 재현 조건이 확인되지 않았다. 모바일과 테마 점검에서 추가 utility의 시각적 영향 여부를 확인한다. |

### 남은 CSS 차이 재현과 환경 비교

Git 추적 소스만 복사한 임시 Windows 폴더에서 Vite 6.4.6으로 기본 빌드를 수행해 83,540 B 로컬 CSS를 재현했다. 같은 폴더와 설치본에서 임시 `src/index.css`에 추가 utility 후보 76개를 `@source inline(...)`으로 제공하자 Vercel의 `index-Djxlh78K.css`가 **파일명, 93,057 B 크기 및 SHA-256까지 일치**했다. 후보를 제공하는 것만으로 utility 76개, `@property` 5개, 호환성 fallback 기본값 5개를 모두 재현할 수 있었다. Vercel의 실제 스캔 후보가 어떤 파일에서 유입됐는지까지 입증하지는 못했다. [Tailwind CSS 소스 탐색](https://tailwindcss.com/docs/detecting-classes-in-source-files)

| 층 | 로컬 Windows 기준 | 실제 Vercel Linux 및 확인 범위 |
| --- | --- | --- |
| Node.js 및 npm | Windows x64, Node 24.16.0, npm 11.13.0. 검증된 격리 설치본 재사용. 해당 설치는 `npm ci --ignore-scripts`였다. | 저장소의 Node 요구사항은 24.x. Dashboard에 Node.js Version Override 표시가 있다. 정확한 실행 Node patch와 npm 버전은 관찰한 로그에서 확인되지 않았다. 캐시 없는 기본 `npm ci`와 성공한 빌드는 확인했다. [Vercel Build Image](https://vercel.com/docs/builds/build-image) |
| CSS와 native tooling | Lockfile에 Tailwind CSS·Vite 플러그인·Oxide 4.1.15, Lightning CSS 1.30.2, SWC 1.13.2, esbuild 0.25.12, Rollup 4.69.3. Windows x64용 optional 바이너리 경로를 선언한다. | Vite 6.4.6, SWC 및 esbuild 버전은 로그에서 확인했다. 같은 lockfile에는 Linux x64 플랫폼 후보가 있고 해당 항목에는 필요한 경우 glibc 조건이 있다. 클라우드의 실제 native binding 목록·해시와 lifecycle 실행 여부는 로그에서 확인하지 못했다. |
| 빌드 입력 | 추적 파일 경로는 242개이며 추가 가설 실험은 격리 복사본에서만 수행했다. | 배포 로그는 300개 다운로드를 보고했다. 집계 범위가 Git 추적 파일과 동일하다는 증거는 없다. 실제 업로드 파일 목록, 빌드 루트와 ignore 적용을 확인해야 추가 후보의 최초 유입원을 확정할 수 있다. |

76개 추가 utility에는 표 표시, 논리 방향 테두리, 텍스트와 필터, 터치 및 구분선 유틸리티가 포함된다. 비교된 추가 경로에 별도 반응형 breakpoint나 다크 모드 variant는 없었다. 전역 호환성 변경은 새 custom property의 기본값이고 기존 선언값 교체는 없었다. 따라서 환경이 다르다는 사실만으로 이 차이의 원인을 native 바이너리나 npm 버전으로 판단할 근거는 없다. `src/index.css`의 홈 배경 토큰은 `#FAF9F6`이며 별도의 다크 배경 토큰 재정의가 없어, 8D에서 `html.dark`와 함께 관찰한 밝은 홈 배경은 현재 소스로 설명된다.

확장 프로그램 없는 Headless Chrome에서 동일한 로컬 HTML·JS·이미지에 CSS만 바꾸는 A/B 검사를 했다. 클라우드와 SHA-256이 같은 CSS를 사용했다. 홈과 `/style-guide`를 390·768·1440px, 시스템 light·dark로 조합한 **12개 조건 모두에서** 요소 위치·크기와 비교한 computed style 19종이 일치했다. 최초 390px 샘플에서는 이미지 로딩을 통제하지 않아 위치 차이가 일관되게 재현되지 않았다. 최종 비교는 양쪽의 이미지 디코딩을 기다렸으며 외부 웹폰트 요청은 양쪽 모두 제외했다. 이 결과는 검사한 화면과 상태에 해당한다. 실기기, 외부 웹폰트 적용 결과, 터치 및 전체 상호작용 상태는 별도 확인 대상이다.

### 콘솔 후속 분류

같은 인증 Chrome에서 최종 Preview의 정상 홈을 새 탭에 열고 Console을 관찰했다. 오류가 재현되지 않았으며 `index.html`의 `placeholder.svg` preload 미사용 경고 1건만 확인했다. 이 항목은 앱이 선언한 리소스 최적화 경고다. 이전의 앱 경로와 정적 자산에 대한 404는 의도한 음성 테스트로 분류한다. 이번 정상 홈에서는 인증 화면이나 인증 실패 메시지가 나타나지 않았다. Phase 8B의 listener 오류와 앞선 8D의 본문 없는 오류 1건은 소스 URL과 스택이 없어 앱·브라우저 확장·Vercel Toolbar 중 발신자를 확정할 수 없다. 재발 시 동일한 인증 세션에서 확장을 제외한 콘솔 기록의 출처 URL, 스택 및 해당 요청 상태를 수집한다.

**릴리스 판단.** 확인한 CSS 차이나 정상 홈에서 재현되지 않은 콘솔 오류를 독립적인 Production 차단 사유로 보지 않는다. 핵심 화면에서 시각적 회귀가 나타나거나 앱에서 발생한 예외가 재현되면 영향 평가가 완료될 때까지 승격을 보류한다.

## 보안 게이트와 롤백

- **의존성 및 설치.** 최종 클라우드 감사의 알려진 취약점은 0건이다. `cache-dir` 미인식 경고 및 SWC 1.13.2와 esbuild 0.25.12의 `allowScripts` 경고가 재현됐으나 캐시 없이 빌드가 완료됐다. 기존 [Phase 8B](PHASE_08B_PREVIEW_ACCEPTANCE_REPORT.md)·[Phase 8C](PHASE_08C_FINAL_RELEASE_CANDIDATE_REPORT.md)의 위험 평가를 유지한다. 실제 스크립트 실행 여부나 `cache-dir`의 주입원은 확정되지 않았다. 현재 경고를 근거로 allowlist를 바꿀 필요는 확인되지 않았다.
- **Deployment Protection.** 기존 인증 세션만 사용했다. 자동 생성된 적이 있는 Automation Bypass Secret의 폐기 상태는 안전한 메타데이터만으로 확인하지 못했다. 사용자가 Vercel에서 폐기 여부를 확인해 기록하는 항목으로 남긴다. `.env.local`과 `.vercel/`은 Git에서 제외된 상태다.
- **롤백.** Dashboard에서 운영 도메인이 `dpl_C1snAE4dDZA6UMerfGoswTx3d7bm`(`93b2dda`)에 연결된 상태를 확인했다. 로그인 계정에서 Rollback 버튼과 조회 대화상자는 열렸지만, 해당 대화상자는 **현재 유효한 롤백 대상이 없다**고 표시했다. 실행 권한과 차기 승격 이후의 재할당 자격은 확인되지 않았다. 로컬 `lovable-baseline`은 `824de1b`를 가리키며 8B에서 원격 일치도 확인했다. Git 복구 지점과 Vercel에서 즉시 선택할 수 있는 배포는 별도다. 승격 전에 프로젝트 소유자가 플랜, 실행 담당자의 유효 권한과 승인된 복구 경로를 확인한다. `93b2dda`는 취약점 이력이 있으므로 복구 대상으로 지정하려면 실제 노출 평가와 별도 승인이 필요하다. [Vercel Instant Rollback](https://vercel.com/docs/instant-rollback), [Vercel 배포 권한](https://vercel.com/docs/rbac/access-roles/extended-permissions)

## 수동 승인과 권장 순서

1. **PR 검토** — Dashboard 소스 SHA, CDN SHA-256 및 CSS 차이 결과를 검토한다.
2. **Preview 승인 전 확인** — 콘솔 오류가 재발하면 기존 권한을 유지한 깨끗한 브라우저에서 출처를 분류한다. Preview의 라이트 복귀·저장값 지속성과 모바일 실기기, 터치, Apple 홈 화면 아이콘, 이미지 53개의 공개 적합성을 검토한다. Automation Bypass 폐기 여부를 확인하고, 현재 Instant Rollback 대상이 없는 상태에서 승인된 복구 경로와 담당자를 확정한다.
3. **사용자 승인 후 병합 및 Production 준비** — 승인 SHA를 기준으로 PR을 병합하고, 후보 SHA가 바뀌면 재검증한다. GitHub 연결 및 Production 설정은 각각 승인된 절차에서만 변경한다.
4. **사용자 승인 후 Production** — 확정된 SHA를 배포하고 운영 도메인, 라우팅, 정적 MIME·404, SEO, favicon 및 콘솔을 스모크 테스트한다. 마지막에 사용자 승인으로 `v1.0.0` 태그 및 릴리스 기록을 만든다.
