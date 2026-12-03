# Changelog

## Unreleased — v1.0.0 준비

최종 Production smoke test와 사용자 승인 후 릴리스 날짜와 Git tag를 기록한다.

### 마이그레이션과 개발 환경

- Lovable에서 독립 개발 환경으로 이전했다. Lovable 개발 플러그인과 tagger를 제거하고 기존 기록과 백업 기준은 보존했다.
- 53개 이미지를 `public/images/`에서 관리한다. Entrepreneurship 슬라이드 50장과 초기 썸네일 3장 동작을 유지했다.
- npm과 `package-lock.json`을 표준화하고 GitHub 기반 브랜치, PR, 검토 절차와 Node.js 24.x 검증 명령을 문서화했다.
- ESLint 오류를 해소하고 Node.js 내장 runner로 TypeScript 단위 테스트 실행을 복원했다. 사용하지 않는 검증 및 CSS 의존성을 정리했다.

### 보안과 배포

- 공개 npm advisory를 기준으로 의존성을 보완했다. React Router 7.18.7, Vite 6.4.6, typescript-eslint 8.74.0으로 업데이트했다. Phase 7E의 전체 및 production 감사는 모두 0건이었다.
- Vercel의 Vite preset과 `dist` 출력을 설정했다. SPA의 직접 라우팅 및 새로고침을 지원하고 없는 정적 자산은 HTTP 404로 처리하는 rewrite 범위를 적용했다.
- Canonical, Open Graph, Twitter와 JSON-LD의 사이트 URL을 승인된 Vercel 도메인으로 갱신했다. 기존 favicon을 명시하고 Twitter는 텍스트 중심 `summary` 카드로 지정했다.

### 알려진 제한

- 기존 Fast Refresh 경고 8건과 단위 테스트 1건의 제한적인 커버리지가 남아 있다.
- 실제 Vercel Preview의 기본 `npm ci`, install script·`cache-dir` 로그, 모바일 실기기 및 공개 이미지 내용 검토가 남아 있다. [Phase 8A 체크리스트](docs/PHASE_08A_RELEASE_PREPARATION_REPORT.md)
