# Phase 8B — Vercel Preview Acceptance Report

## 판정

Vercel의 보호된 Preview가 `Ready` 상태이며 기본 `npm ci`와 Vite 빌드가 성공했다. Vercel 설치 감사와 로컬 lockfile 감사 모두 **취약점 0건**이다. 설치 경고 자체에서 현재 빌드를 차단하는 문제는 확인되지 않았다. **PR 검토는 시작할 수 있으며, 최종 Preview 수락과 Production 승격은 보류한다.** 배포 SHA의 독립 대조, 이미지 바이트 비교, 브라우저 콘솔 재현 및 수동 승인 항목이 남았다.

## 배포 식별과 Git 기준

| 항목 | 확인 결과 |
| --- | --- |
| 대상 | [Vercel Preview](https://resumemandy-dojb90ymo-smmhk.vercel.app) · `dpl_7RAXiVFqBXM9jNgajWwX5Nzv78Rq` |
| 환경 및 상태 | `preview`, `READY`. Vercel CLI 68.2.0의 `inspect --json` 확인 |
| 시각 및 리전 | 2026-12-02 17:16:55 PST 생성, Build Logs의 리전 `iad1` |
| 후보 소스 | 사용자 제공 `4eb0c53`. 로컬 `HEAD`와 원격 추적 브랜치 `origin/migration/lovable-exit`에서 전체 SHA `4eb0c53e4ff720e081b16d739882601f52daa7ac` 확인. Preview 소스의 SEO 및 favicon 링크는 후보와 일치했다. 설치 및 빌드 로그와 CLI JSON 응답에 Git SHA가 없어 배포와 커밋의 직접 연결은 미검증이다. |
| 시간 | 사용자 제공 19초의 집계 기준은 미확인이다. Vercel CLI JSON의 `timeToReady`는 15.350초, build log의 `Build Completed`는 12초이며 서로 다른 측정값이다. |
| 현재 운영 | [Production](https://resumemandy.vercel.app) alias는 `dpl_C1snAE4dDZA6UMerfGoswTx3d7bm`에 연결되어 `production`, `Ready`로 조회됐다. |
| Git 보호 | `.env.local` 및 `.vercel/project.json`은 ignore 규칙으로 제외됐고 `.env.local` 및 `.vercel/`의 추적 파일은 없다. 검사에는 경로와 Git 메타데이터만 사용했다. |

`lovable-baseline`은 로컬과 GitHub 원격에 모두 **annotated tag**로 존재한다. 태그 객체는 `28675a46894c28f104d53a9155b87e3ef98e0fec`, 가리키는 커밋은 `824de1b8dae12ab00c88b2738d15355dd65e0311`로 일치한다. 이 커밋은 현재 브랜치와 원격 추적 `main`의 merge base다. Phase 8A에서 태그가 없던 상태에서 갱신된 결과다.

## 최초 배포와 최종 Preview 비교

현재 Production alias의 빌드 로그 및 [Phase 7C 기록](PHASE_07C_SECURITY_AUDIT_REPORT.md)을 기준으로 비교했다. 최초 배포의 `93b2dda`는 Phase 7C의 기록값이다.

| 확인 항목 | 최초 Production | Phase 8B Preview |
| --- | --- | --- |
| 설치 명령 | `npm ci` | `npm ci`, 빌드 캐시 미사용 및 7초 내 294개 설치·295개 감사 |
| Vite | 5.4.21 | 6.4.6 |
| npm 취약점 | Critical 3 / High 14 / Moderate 3, 총 20건 | 0건 |
| `cache-dir` | Unknown npm environment config | 동일 경고 |
| lifecycle script 정책 경고 | SWC 1.13.2, Oxide 4.1.14, esbuild 0.21.5 | SWC 1.13.2, esbuild 0.25.12 |
| 빌드 결과 | `Build Completed` 및 `Deployment completed` | 동일 |

Preview 로그의 0건은 클라우드 기본 설치에서 관찰한 감사 결과다. 별도로 로컬 후보에서 `npm audit --package-lock-only --ignore-scripts --fetch-retries=0` 및 동일 명령에 `--omit=dev`를 추가한 감사 모두 0건이었다. 로컬 재검사는 설치 없이 lockfile을 기준으로 했다.

### 설치 경고

- `cache-dir`은 npm이 알 수 없는 환경 설정으로 보고했다. 표준 npm 캐시 키는 `cache`다. 이번 캐시 비활성 빌드는 완료됐다. 플랫폼의 환경 키 주입원과 향후 npm 버전에서의 영향은 미확인이다. [npm 설정 문서](https://docs.npmjs.com/cli/using-npm/config/)
- `@swc/core@1.13.2`와 `esbuild@0.25.12`는 `allowScripts` 적용 범위 밖이라는 경고를 남겼다. SWC 설치 스크립트는 네이티브 바인딩을 확인하고 필요 시 WASM fallback을 설치하며, esbuild는 플랫폼 바이너리를 확인하고 필요 시 별도 획득 경로를 사용한다. 각각의 실제 실행 여부, 클라우드 npm 버전과 설정은 해당 로그에서 확인되지 않았다. 현재 Linux 빌드가 완료됐으므로 이번 결과에서 별도 허용의 필요성은 확인되지 않았다. 실패할 경우에만 실행 필요성·출처·권한을 확인해 별도 승인으로 판단한다. [npm 설치 스크립트 정책](https://docs.npmjs.com/cli/commands/npm-install-scripts/), [Phase 8A 사전 검토](PHASE_08A_RELEASE_PREPARATION_REPORT.md)
- 클라우드 JS는 로그상 386.96 kB로 로컬과 표시 크기가 같고 파일명 해시는 다르다. CSS는 클라우드 93.06 kB, Phase 8A 로컬 83.54 kB이며 파일명 해시도 다르다. 도구 출력은 실제 차이를 보여주지만 원인은 미확인이다. 최종 UI 승인 전 동일 SHA의 배포 입력 범위와 생성 CSS의 선택자·선언을 비교한다.

## 실제 Vercel HTTP 및 브라우저 결과

인증 없는 Preview 루트 요청은 HTTP 302를 반환했다. 기존 로그인된 Chrome에서 같은 URL의 사이트가 렌더링됐다. Vercel CLI는 배포 정보와 로그 조회에 사용했다. 공식 문서상 `vercel curl`은 우회 토큰을 가져오거나 자동 생성할 수 있어 이번 보호 조건에서는 사용하지 않았다. [Vercel CLI inspect](https://vercel.com/docs/cli/inspect), [Vercel CLI curl](https://vercel.com/docs/cli/curl)

| 항목 | 실제 Preview 결과 |
| --- | --- |
| 홈·Style Guide·NotFound | 홈 렌더링, 직접 입력한 `/style-guide`와 새로고침 후 `Design System` 렌더링, 존재하지 않는 확장자 없는 경로의 React 404 화면과 홈 링크 확인. React NotFound 문서의 HTTP 상태는 별도 확인 대상이다. |
| 이미지 53개 | Chrome DevTools Network에서 고유 이미지 요청 53개를 확인했다. JPEG 47개는 HTTP 200, JPEG 3개와 PNG 3개는 HTTP 304였다. 프로필 PNG는 최초 홈 화면에서 표시되지 않았으나 직접 열기(1024×1024) 및 이후 홈 새로고침에서 정상 렌더링을 확인했다. **Preview 응답 원본과 Git 파일의 SHA-256 비교는 미검증이다.** |
| 정적 MIME | 이미지 Network 유형은 JPEG와 PNG로 표시됐고 실제 JS·CSS가 로드된 화면을 확인했다. 각 `Content-Type` 헤더의 정확한 값 및 JS·CSS·favicon의 샘플 헤더 대조는 미검증이다. |
| 누락 자산 | 없는 JPG, JS, CSS 각각에서 DevTools에 HTTP 404가 기록됐다. 누락 이미지에 Vercel의 `NOT_FOUND` 문서가 나타났다. |
| SEO·favicon | 실제 HTML 소스에서 canonical, Open Graph `og:url`, Twitter URL과 JSON-LD `url`이 모두 `https://resumemandy.vercel.app/`임을 확인했다. Twitter `summary` 및 `/favicon.ico` 링크를 확인했다. 아이콘의 다운로드 바이트와 브랜딩 승인 여부는 미확인이다. |
| 화면·탐색 | Chrome 일반 데스크톱 창과 Responsive 에뮬레이션 390px에서 홈과 프로필 렌더링 확인. 모바일에서 Experience 클릭 후 URL이 `/#work`로 바뀌고 해당 화면으로 스크롤됐다. Back to top으로 위쪽 이동을 확인했다. 모바일 실기기는 사용자 검토 대상이다. |
| 갤러리·키보드 | 초기 썸네일 3개, 펼친 후 1–50번 버튼 및 `Show Fewer Slides`, 50번 썸네일 클릭 시 lightbox 열림, Escape로 닫힘을 확인했다. 방향키 입력은 시도했으나 슬라이드 인덱스 순환과 50장 전체 lightbox 탐색은 확인하지 못했다. |
| 테마 | Preview의 다크/라이트 전환·유지 여부는 미검증이다. Phase 8A의 로컬 저장값 기반 통과 기록은 Preview 결과와 구분한다. |
| 콘솔 | Preview 홈에서 비동기 listener 메시지 채널 종료 오류가 5회 묶여 표시됐고 `placeholder.svg` preload 미사용 경고 1건을 확인했다. 확장 프로그램이 활성화된 Chrome을 사용했으며 오류 출처는 확정하지 못했다. 기존 인증을 유지할 수 있는 깨끗한 프로필에서 재현 여부와 앱·Vercel Toolbar·확장 프로그램 기원을 확인한다. |

## 보안 게이트, 롤백 및 PR 준비도

- **의존성 보안.** 확인된 High/Critical advisory나 수용해야 하는 보안 예외는 없다. 설치 경고만으로 릴리스를 차단할 근거는 확인되지 않았다. 깨끗한 프로필에서도 콘솔 오류가 재현되거나 파일·스타일 검증에서 기능 차이가 확인되면 원인과 영향 평가 전까지 Production 승격을 보류한다.
- **롤백.** 즉시 대조할 수 있는 현재 Production deployment ID와 Lovable 기준 태그가 있다. Instant Rollback의 실행 권한, 플랜 자격, 이전 배포 재할당 가능 여부는 미검증이다. 기존 운영 대상에는 이 보고서의 20건 감사 이력이 있으므로 이를 보안상 검증된 무위험 fallback으로 간주할 수 없다. 롤백을 결정하기 전에 실제 노출과 취약점 복원 여부를 평가하고, 사용자 승인 후 할당 변경 또는 검증된 Git revert를 수행한 뒤 smoke test를 반복한다. [Vercel Instant Rollback](https://vercel.com/docs/instant-rollback)
- **PR 준비도.** PR 검토 자료는 준비됐다. 병합·Production 승격 전에 Vercel Dashboard/CLI 원본 배포 기록에서 승인 SHA와 Preview를 연결하고, 클라우드 CSS 차이 및 콘솔 오류의 원인을 확인한다. 승인된 브라우저 세션으로 이미지 53개 바이트의 Git SHA-256 대조와 정적 응답 헤더 확인을 완료하고, 테마 및 전체 lightbox 순회를 재검증한다.
- **사용자 승인 항목.** 모바일 실기기에서 터치·레이아웃을 검토하고, 이미지 53개의 공개 적절성과 favicon 브랜딩을 검토한다. 이후 사용자가 승인한 SHA의 PR 및 Production 절차를 진행한다. Production smoke test 및 이해관계자 승인 후 `v1.0.0` 태그를 생성한다. [Phase 8A 릴리스 체크리스트](PHASE_08A_RELEASE_PREPARATION_REPORT.md)
