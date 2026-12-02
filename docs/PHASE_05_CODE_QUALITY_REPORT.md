# Phase 5 — 코드 품질 개선 보고서

2026-12-02 · `migration/lovable-exit` · 기준 커밋 `15d1516`

## 초기 기준선

작업 시작 시 작업 트리와 인덱스에 변경이 없었다. [초기 분석](../PROJECT_ANALYSIS.md)과 [Phase 2 이전 보고서](PHASE_02_MIGRATION_REPORT.md)의 ESLint 오류 5개·경고 9개를 재현했다. 앱 및 Node 설정 타입 검사와 기준선 프로덕션 빌드는 통과했다. Node에서 기존 테스트를 직접 실행하면 assertion 실행 전에 `ERR_MODULE_NOT_FOUND`가 발생했다.

## 오류 원인 및 수정

| 파일 | 오류 원인 | 수정 |
| --- | --- | --- |
| `src/components/ui/animated-sections-1.tsx` | GSAP Observer ref에 명시적 `any` 사용 | `Observer \| null`을 지정해 생성 및 정리 동작 유지 |
| `src/components/ui/command.tsx` | 멤버 없는 interface가 `DialogProps`를 확장 | 동등한 type alias 사용 |
| `src/components/ui/scroller-1.tsx` | ref 콜백의 대입식 반환을 `@ts-ignore`로 가림 | 블록 본문에서 값을 저장해 콜백이 `void`를 반환하도록 수정 |
| `src/components/ui/textarea.tsx` | 멤버 없는 interface가 기본 textarea props를 확장 | 기존 이름을 유지하는 type alias 사용 |
| `tailwind.config.ts` | ES module 설정에서 CommonJS `require()` 사용 | 같은 Tailwind 플러그인을 ES import로 로드 |

`src/components/ui/sonner.tsx`에서는 저장소 내 사용처가 없는 `toast` 재내보내기를 제거했다. `Toaster` 동작과 `sonner` 패키지는 유지했다. lint 설정과 규칙은 변경하지 않았다.

## 테스트 실행 복구

Node ESM은 상대 경로에 파일 확장자를 자동으로 붙이지 않는다. `tests/portfolio-data.test.ts`의 import에 `.ts`를 명시하고 기존 `node:test` 및 모든 assertion을 유지했다. 대상 데이터의 타입 별칭 import는 TypeScript strip 단계에서 제거되므로 별도 alias loader가 필요하지 않았다. `package.json`의 `npm test`는 Node 24의 내장 러너로 `tests/**/*.test.ts`를 실행한다. `README.md`에 실행 명령과 Node 요구 사항을 추가했다. 의존성 및 lockfile 변경은 없다.

## 검증 결과

| 검사 | 변경 전 | 변경 후 |
| --- | --- | --- |
| `node node_modules/typescript/bin/tsc --noEmit -p tsconfig.app.json` | 통과 | 통과 |
| `node node_modules/typescript/bin/tsc --noEmit -p tsconfig.node.json` | 통과 | 통과 |
| `npm run lint` | exit 1, 오류 5개·경고 9개 | exit 0, 오류 0개·경고 8개. 신규 진단 없음 |
| 단위 테스트 | `node --test tests/portfolio-data.test.ts` 실행 시 ESM 해석 실패 | `npm test` 1건 통과, 실패 0건 |
| `npm run build` | 통과 | 통과. 변경 전후 Vite 출력 CSS·JS의 해시 파일명 동일 |
| `git diff --check` | 시작 시 변경 없음 | 통과 |

Windows의 샌드박스에서 esbuild가 상위 디렉터리를 읽지 못해 기준선 빌드가 처음에 실패했다. 기준선과 변경 후 빌드는 모두 해당 제한 밖에서 성공했다. 검증에 사용한 Node 버전은 24.16.0이다.

## 남은 경고

8개 모두 `react-refresh/only-export-components` 경고다. 기존 export와 호출 구조를 유지하기 위해 이번 범위에서는 다음을 보존했다.

| 파일 | 경고 원인 및 유지 이유 |
| --- | --- |
| `src/components/ThemeProvider.tsx`, `src/components/ui/form.tsx`, `src/components/ui/sidebar.tsx` | 컴포넌트와 Context를 읽는 hook을 함께 내보낸다. 분리 시 Context 공유 구조와 import 경로를 함께 검토해야 한다. |
| `src/components/ui/badge.tsx`, `src/components/ui/button.tsx`, `src/components/ui/navigation-menu.tsx`, `src/components/ui/toggle.tsx` | 컴포넌트와 스타일 함수가 같은 모듈에 있다. 특히 `buttonVariants`는 다른 UI 모듈도 사용한다. 정리하려면 공용 스타일 export 및 호출부를 함께 검토해야 한다. |
| `src/components/ui/expand-on-hover.tsx` | 기존 export 이름 `HoverExpand_001`의 밑줄이 플러그인의 컴포넌트 이름 패턴에 맞지 않는다. 이름과 import 계약을 유지했다. |

## 수정 파일

- 오류 수정 — `src/components/ui/animated-sections-1.tsx`, `src/components/ui/command.tsx`, `src/components/ui/scroller-1.tsx`, `src/components/ui/textarea.tsx`, `tailwind.config.ts`
- 경고 수정 — `src/components/ui/sonner.tsx`
- 테스트 복구 및 실행 안내 — `tests/portfolio-data.test.ts`, `package.json`, `README.md`
- 검증 기록 — `docs/PHASE_05_CODE_QUALITY_REPORT.md`

## 남은 위험 및 다음 단계

- 남은 경고는 개발 중 Fast Refresh 경계에 관한 진단이다. 정리할 경우 별도 변경에서 export 호환성과 상태 유지 여부를 브라우저로 검증한다.
- 현재 단위 테스트는 포트폴리오 데이터 한 건을 검증한다. 브라우저에서의 갤러리, 모바일 레이아웃, 내비게이션 동작은 이번 작업에서 직접 검사하지 않았다.
- 내장 러너는 현재 데이터 모듈처럼 Node에서 해석 가능한 TypeScript를 대상으로 한다. 향후 JSX나 Vite 런타임 별칭을 쓰는 테스트를 추가할 경우 실행 방식을 재검토한다.

추천 커밋 메시지 `fix: resolve lint errors and restore portfolio tests`
