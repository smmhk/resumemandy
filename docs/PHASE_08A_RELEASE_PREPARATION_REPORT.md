# Phase 8A — Final Release Preparation Report

## 요약

`v1.0.0`의 로컬 릴리스 준비를 완료했다. 승인된 운영 도메인을 SEO 메타데이터에 반영하고 README 및 Unreleased 변경 기록을 정리했다. 현재 lockfile의 전체 및 production npm 감사는 각각 0건이다. 최종 릴리스에는 검토된 커밋의 Vercel Preview와 Production 검증, 사용자 승인이 필요하다.

## Git 및 롤백 기준

| 항목 | 확인 결과 |
| --- | --- |
| 작업 시작 상태 | `migration/lovable-exit`, clean working tree, staged 변경 없음 |
| Phase 7C·7D·7E | 감사·수정·메이저 업그레이드 보고서, manifest 및 lockfile이 `35f50a5`에 포함돼 있다. 로컬 HEAD와 GitHub의 원격 브랜치 SHA가 일치한다. |
| 기존 Lovable 기준 | `824de1b`는 최초 마이그레이션 커밋 `15d1516`의 부모이며, 현재 로컬·원격 `main`이 가리킨다. |
| 기존 Vercel 배포 기준 | `93b2dda`는 Phase 7C에 기록된 첫 Vercel 배포 기준이다. 현재 공개 운영 URL의 HTTP 200은 확인했으나 응답의 배포 ID와 SHA는 미확인이다. |
| 백업·릴리스 태그 | 로컬 전체와 `git ls-remote --tags origin`에서 태그가 반환되지 않았다. 기존 Lovable 복구 기준은 커밋 SHA다. |

릴리스 직전 현재 운영 Deployment ID, 검증된 SHA, 롤백 대상의 접근 권한과 가용성을 기록한다. 장애가 나면 사용자 승인 후 검증된 이전 Vercel deployment로 롤백하고 웹 경로와 자산을 재검사한다. Vercel 롤백이 불가능하면 승인된 Git revert로 빌드하거나 기존 Lovable 호스팅의 복구 경로를 확인한다. `93b2dda`로 되돌리면 Phase 7C의 취약 경로가 복원될 수 있으므로, 복구 대상의 npm 감사와 실제 노출을 먼저 평가한다. [배포 가이드](DEPLOYMENT_GUIDE.md), [Vercel Instant Rollback](https://vercel.com/docs/instant-rollback)

## 변경 파일 및 SEO

| 파일 | 변경 내용 |
| --- | --- |
| `index.html` | Canonical, `og:url`, `twitter:url`, JSON-LD `Person.url`을 `https://resumemandy.vercel.app/`로 변경했다. 기존 favicon의 명시적 링크를 추가하고 Twitter 카드 유형을 `summary`로 변경했다. |
| `README.md` | 운영 URL, 검증 버전, npm 개발·감사 명령, 브랜치·Vercel 절차, 자산 관리, 보고서, 알려진 제한 및 작업 목록을 정리했다. |
| `CHANGELOG.md` | 마이그레이션, 코드 품질, 종속성 정리, 보안, SPA 배포, 잔여 검증을 `Unreleased — v1.0.0 준비`로 기록했다. |
| `docs/PHASE_08A_RELEASE_PREPARATION_REPORT.md` | 릴리스 기준, 검증 결과, 배포 전 체크리스트를 기록했다. |

공유용으로 지정된 이미지가 없어 `og:image`와 `twitter:image`를 추가하지 않았다. 기존 제목, 설명, JSON-LD `sameAs`, 포트폴리오 링크와 역사 기록은 보존했다. `public/robots.txt`는 전체 크롤링 허용 상태다. 현재 대표 색인 URL은 루트 한 개로 설정돼 있어 별도 sitemap 추가는 보류했다. `/style-guide`도 SPA 엔트리의 루트 canonical을 사용한다. 별도 색인이 필요하면 route-specific metadata부터 검토한다.

## 보안 릴리스 게이트

- Phase 7E의 보안 업데이트 버전과 lockfile을 유지했다. npm clean install은 lockfile을 바꾸지 않았으며 두 감사 모두 0건이다. 현재 공개 advisory를 기준으로 보류 중인 High/Critical 또는 승인할 보안 예외는 없다.
- Git 파일 이름과 ignore 규칙을 확인했다. `.env.local`, `.vercel/`, `dist/`, `node_modules/`은 무시되며 발견된 추적 대상 비밀 파일은 없다. 일반적인 토큰·개인키 패턴을 파일명만 출력하는 검색으로 작업 파일과 빌드의 HTML·JS·CSS에 적용해 일치 항목을 발견하지 못했다. 이 제한된 패턴 검사는 커스텀 자격 증명, 자산에 포함된 콘텐츠, 이전 Git 이력 및 클라우드 로그를 다루지 않는다.
- `dist/`는 59개 정적 파일로 구성된다. Git 추적 범위에는 `.lovable/`, legacy asset pointers, 보고서가 있으며 `.vercelignore`는 발견되지 않았다. Preview는 승인 SHA의 clean checkout에서 준비하고 CLI 입력 파일 및 최종 제공 디렉터리를 각각 검토한다. 현재 릴리스의 필요성이 확인될 경우 별도 승인에 따라 업로드 제외를 검토한다. [Vercel 업로드 제외 문서](https://vercel.com/docs/deployments/vercel-ignore)
- **설치 정책.** 격리 설치는 `--ignore-scripts`를 사용했다. Vercel의 기본 `npm ci`는 설치 환경의 npm 및 정책에 따라 lifecycle script를 실행하거나 제한할 수 있다. `@swc/core@1.13.2`의 `postinstall`은 네이티브 바인딩을 확인하며 필요 시 npm으로 WASM fallback을 설치한다. `esbuild@0.25.12`의 `postinstall`은 바이너리를 검증하며 필요 시 플랫폼 패키지를 npm 또는 레지스트리로 가져온다. 둘 다 빌드 환경에서 실행되며 하위 프로세스는 상속된 권한과 환경에 접근할 수 있다. 현재 `@tailwindcss/oxide@4.1.15`의 설치된 manifest 및 lockfile에는 lifecycle script 표시가 없으며, `fsevents`는 macOS 전용 선택 의존성이다. [npm ci 문서](https://docs.npmjs.com/cli/v11/commands/npm-ci/)
- **잔여 빌드 로그 확인.** 과거 Vercel `cache-dir` 및 스크립트 경고의 재현 여부와 cloud npm 버전, script 정책, Linux 네이티브 패키지 해석을 승인된 Preview에서 확인한다. 결과에 따라 필요한 스크립트의 출처·동작과 자격 증명 접근 범위를 검토한 뒤 별도 승인을 받는다. [Phase 7C](PHASE_07C_SECURITY_AUDIT_REPORT.md), [Phase 7D](PHASE_07D_SECURITY_REMEDIATION_REPORT.md), [Phase 7E](PHASE_07E_MAJOR_SECURITY_UPGRADE_REPORT.md)

**판정.** 로컬 감사와 빌드는 검토를 진행할 수 있는 상태다. 실제 Preview의 기본 설치·빌드, 배포 파일 범위 및 Production 스모크 증거가 확보될 때까지 최종 릴리스 승격과 태깅은 보류한다. npm 감사와 배포 범위 검토는 릴리스마다 반복한다.

## 로컬 검증

Windows의 격리 복사본, Node.js `24.16.0`, npm `11.13.0`에서 실행했다.

| 검사 | 결과 |
| --- | --- |
| `npm ci --ignore-scripts --no-audit --no-fund --prefer-offline --fetch-retries=0` | 통과. 294개 설치, lockfile 동일 |
| `node node_modules/typescript/bin/tsc --noEmit -p tsconfig.app.json` | 통과 |
| `node node_modules/typescript/bin/tsc --noEmit -p tsconfig.node.json` | 통과 |
| `npm run lint` | 오류 0건, 기존 Fast Refresh 경고 8건 |
| `npm test` | 1건 통과 |
| `npm run build` | 통과. Phase 7E와 59개 중 58개의 경로·크기·SHA-256 일치. SEO를 반영한 `index.html`만 변경 |
| `npm audit` 및 `npm audit --omit=dev` | 둘 다 0건. JSON과 텍스트 결과 확인 |
| `git diff --check` | 통과. 새 Markdown도 별도 whitespace 검사 |
| Headless Chrome | 로컬 rewrite 서버에서 홈, 직접 `/style-guide` 및 새로고침, React NotFound, desktop/mobile 크기, 테마 저장값, 스크롤, 초기 3개 및 50장 lightbox, 키보드, 자산 53개 MIME 및 누락 자산 404, Vite HMR 확인. 의도한 NotFound 로그 1건 외 브라우저 오류 0건. |
| SEO 및 정적 응답 | 빌드된 DOM에서 Canonical·OG·Twitter·JSON-LD URL, `summary` 카드, favicon 링크 검사. 로컬 favicon·robots 응답의 상태와 파일 확인, sitemap HTTP 404. |
| 현재 운영 URL | 공개 `GET /`은 HTTP 200 및 `text/html`. 이번 수정의 Vercel Preview·Production 배포 결과는 미검증. |

## 최종 릴리스 체크리스트

- [x] 원격 브랜치, 기존 Lovable 기준 및 태그 유무, Phase 7C·7D·7E 커밋 확인.
- [x] 운영 SEO 메타데이터와 `Unreleased` 변경 기록 준비. 격리 설치, 로컬 빌드, 감사 및 브라우저 회귀 검사.
- [ ] 보안 커밋 `35f50a5`와 Phase 8A 메타데이터·문서 diff 검토 및 승인. 실제 배포 입력 파일과 이미지 공개 범위를 점검한다.
- [ ] 사용자 승인 후 정확한 릴리스 후보 SHA의 clean checkout에서 기존 Vercel 프로젝트에 Preview를 만든다. 프로젝트와 배포 대상이 Preview인지 확인하고 자동 Production 할당을 피한다.
- [ ] Preview Build Logs의 SHA, Node/npm, 기본 `npm ci`, `npm run build`, `dist`, install script·`cache-dir` 경고를 확인한다. 노출 범위와 감사 결과를 재확인한다.
- [ ] Preview에서 라우팅·새로고침·NotFound, 메타데이터, favicon·robots, CDN MIME·누락 자산 404, 브라우저 콘솔과 갤러리를 확인한다.
- [ ] 모바일 실기기에서 화면과 터치 탐색을 확인한다. 공개 이미지 53개의 내용과 공개 적절성은 사용자가 검토한다.
- [ ] `migration/lovable-exit → main` PR에서 Preview와 SHA 일치 여부를 확인한 후 사용자 승인으로 병합한다. 병합으로 후보가 바뀌면 재검증한다.
- [ ] 독립 버전이 `main`에 포함된 것을 확인한 뒤 승인된 GitHub 저장소만 기존 Vercel 프로젝트에 연결한다. Production Branch와 자동 도메인 할당 설정을 먼저 확인한다.
- [ ] 직전 Production 롤백 대상과 Deployment ID를 기록한다. 사용자 승인 후 확인된 `main` SHA를 Production에 배포하고 루트, 직접 경로, CDN 자산과 SEO를 스모크 테스트한다.
- [ ] Production 검증 완료 후 사용자 승인으로 실제 배포 SHA에 `v1.0.0` 태그를 붙이고 릴리스 날짜를 기록한다.
- [ ] 외부 résumé 및 LinkedIn의 웹사이트 링크를 승인된 운영 URL로 갱신하고 새 링크를 확인한다.

권장 커밋 메시지 `chore(release): prepare v1.0.0 metadata and release docs`
