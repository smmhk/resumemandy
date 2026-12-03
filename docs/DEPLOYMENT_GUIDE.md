# Vercel 배포 가이드

`resumemandy`는 Vite로 빌드하는 정적 React SPA다. 이 문서는 승인 이후의 작업 순서를 설명한다. Phase 7A에서는 Vercel 프로젝트를 생성하거나 연결하지 않았다. [Phase 7A 검증 보고서](PHASE_07A_DEPLOYMENT_PREPARATION_REPORT.md)

## 권장 프로젝트 설정

| 항목 | 값 |
| --- | --- |
| Framework Preset | Vite |
| Root Directory | 저장소 루트 |
| Node.js Version | 24.x. `package.json`의 `engines.node`와 동일 |
| Package manager / Install Command | npm / `npm ci` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Environment Variables | 현재 애플리케이션에서 요구되는 값 없음 |
| Production Branch | `main`. 독립 버전 병합 후 Git 연결 |
| Auto-assign Custom Production Domains | 초기 릴리스에서는 끄고 검증된 Production 빌드를 수동 승격 |
| Preview 접근 | 계정과 플랜이 지원하는 접근 보호 사용. 검토자에게만 URL 공유 |

명령과 출력 디렉터리는 `vercel.json`에 선언돼 있다. 첫 Preview 로그에서 Node 24.x와 설정 적용을 확인한다. [Vercel 빌드 설정](https://vercel.com/docs/builds/configure-a-build) · [Node.js 버전](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions) · [Production 승격](https://vercel.com/docs/deployments/promoting-a-deployment)

## 1. 최초 Preview

현재 로컬 `main`에는 기존 Lovable 버전이 있다. Vercel이 Git 저장소를 가져올 때 일반적으로 `main`을 Production Branch로 선택하므로, 최초 Preview를 검토할 때에는 그 저장소를 대시보드에서 바로 import하지 않는다. [Vercel Git 배포](https://vercel.com/docs/git)

1. 사용자 승인 후 독립 버전이 포함된 `migration/lovable-exit` 커밋 SHA를 기록하고, 깨끗한 임시 checkout에서 해당 SHA와 로컬 검증 결과를 확인한다.
2. 승인된 Vercel 팀에 Git 연결이 없는 프로젝트를 준비한다. 해당 임시 checkout에서 Vercel CLI로 프로젝트를 선택하고 Preview를 배포한다. 프로젝트 생성 또는 선택은 승인된 팀과 프로젝트를 확인한 후 진행한다. `.vercel/`은 임시 checkout의 로컬 링크 정보로 유지한다.
3. CLI의 Preview 명령은 `vercel deploy`다. Preview URL, Deployment ID와 원본 커밋 SHA를 PR에 기록한다. Production 옵션 `--prod`는 이 단계에서 사용하지 않는다. [Vercel CLI 배포 가이드](https://vercel.com/docs/projects/deploy-from-cli)
4. Preview 렌더링, MIME, 새로고침 및 오류 상태를 확인한다. 아래 체크리스트를 사용한다.

## 2. PR 검토와 Git 연결

1. `migration/lovable-exit` → `main` PR에서 설정, lockfile, 검증 결과, Preview URL 및 SHA를 확인한다. Preview와 PR의 소스가 바뀌면 새 SHA를 기준으로 다시 검증한다.
2. 사용자가 승인한 Vercel 생산 도메인이 확정되면 canonical, `og:url`, `twitter:url`, JSON-LD의 `url` 변경을 별도 승인된 변경으로 검토한다. 기존 Lovable 사이트는 대체 사이트 수락까지 보존한다.
3. 사용자가 PR을 병합한 뒤 GitHub의 `main` HEAD가 독립 버전인지 확인한다. 이후 Vercel GitHub App에 기존 private 저장소만 선택적으로 허용하고 승인된 Vercel 프로젝트에 연결한다. 조직 승인이나 private 저장소 접근 요건은 실제 GitHub 소유 범위와 Vercel 플랜에서 확인한다.
4. Production Branch를 `main`으로 확인하고 후속 작업 브랜치의 Git Preview를 사용한다. 연결 또는 배포 시점에 SHA를 다시 확인한다. [Vercel GitHub 연동](https://vercel.com/docs/git/vercel-for-github)

## 3. Preview 및 Production 승인 체크

- [ ] Build Logs에서 Node 24.x, `npm ci`, `npm run build`, `dist`와 배포할 SHA를 확인한다.
- [ ] `/`와 `/style-guide`를 새 탭에서 열고 `/style-guide`에서 새로고침한다.
- [ ] 임의의 확장자 없는 경로에서 React NotFound가 렌더링되는지 확인한다. SPA 응답은 HTTP 200일 수 있다.
- [ ] 실제 JPG, PNG, JS, CSS, favicon 및 `robots.txt`가 필요한 상태 코드와 MIME으로 제공되는지 확인한다.
- [ ] 존재하지 않는 이미지·JS·CSS를 GET으로 요청해 HTTP 404와 SPA HTML 미반환을 확인한다.
- [ ] 모바일·데스크톱에서 내비게이션, 이미지, 초기 썸네일 3장 및 라이트박스 50장 탐색을 확인한다.
- [ ] 운영 도메인의 SEO 메타데이터와 Preview 접근 범위를 확인한다.
- [ ] 승인된 `main` SHA에서 생성된 Production 빌드를 확인한 뒤 사용자가 수동으로 승격한다. 도메인 연결이나 DNS 변경은 별도 승인을 받는다.

## 4. 릴리스 기록과 롤백

승격 후 사용자가 실제로 제공된 `main` 커밋에 승인된 annotated release tag를 생성한다. 예를 들어 `v1.0.0`은 이미 있는 태그와 충돌하지 않는지 확인한 뒤 사용한다. 릴리스 기록에는 커밋 SHA, Preview 및 Production Deployment ID, 도메인과 검증 시간을 남긴다. 기존 Lovable baseline 태그와 릴리스 태그를 보존한다.

1. 문제가 발생하면 이전의 정상 Production Deployment가 실제 Production에 연결된 이력이 있고 현재 플랜에서 자격을 충족하는지 확인한다. 사용자가 승인하면 Vercel Instant Rollback을 사용한 뒤 페이지·정적 자산 상태를 재확인한다.
2. 첫 Vercel 릴리스에는 이전에 Production 트래픽을 처리한 Vercel 배포가 없을 수 있다. 이 경우 최초 전환 전에는 기존 Lovable 운영 경로를 유지한다. 이미 전환한 경우 기존 호스팅으로 복구 가능한지와 접근 권한, 승인된 도메인 복구 절차를 확인한다. Git에서 검증된 수정 또는 revert 커밋으로 새 Production 빌드를 만드는 방법도 있다.
3. Vercel 롤백은 Git 이력을 바꾸지 않는다. `main`을 검토된 수정 또는 revert로 운영 의도와 맞추고, 다음 배포 때 자동 도메인 할당 상태를 확인한다. [Vercel Instant Rollback](https://vercel.com/docs/instant-rollback)
