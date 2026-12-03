# Phase 6A — 미사용 검증 의존성 정리

2026-12-02 · `migration/lovable-exit` · 기준 커밋 `cc63b2b`

## 제거 근거

[Phase 6 분석](PHASE_06_DEPENDENCY_ANALYSIS.md)을 바탕으로 앱 소스 전체, 타입 검사에 포함되는 미사용 UI, 설정, CSS, npm scripts 및 테스트를 다시 검색했다. 두 패키지의 직접 참조는 `package.json` 선언과 lockfile에서만 확인했다. `src/components/ui/form.tsx`는 `react-hook-form`을 사용하며 resolver나 Zod를 import하지 않는다. `tests/portfolio-data.test.ts`는 Node 내장 테스트 러너와 assertion을 사용한다. 변경 전 lockfile에서 두 패키지를 요구하는 일반·선택·peer 의존성은 확인되지 않았다.

승인된 두 직접 선언을 격리 복사본에서 npm으로 제거했다. 검증 완료 후 해당 manifest와 lockfile을 작업 트리에 반영했다.

## 인벤토리와 lockfile

| 항목 | 이전 | 이후 |
| --- | ---: | ---: |
| 직접 production 의존성 | 53 | 51 |
| 직접 development 의존성 | 19 | 19 |
| 직접 의존성 합계 | 72 | 70 |
| 자체 root를 제외한 lockfile 항목 | 415 | 413 |
| 직접 위치 외 lockfile 항목 | 343 | 343 |

`@hookform/resolvers 3.10.0`과 `zod 3.25.76`의 직접 선언 및 잠금 항목을 제거했다. 두 패키지는 갱신된 lockfile의 일반·선택·peer 의존성과 `npm ci` 이후 설치 트리에도 없다. 기존 패키지 버전 변경이나 새 항목은 없다. 나머지 모든 lockfile 항목의 메타데이터도 일치한다.

## 검증 결과

Windows에서 Node.js 24.16.0과 npm 11.13.0을 사용했다. 작업 트리의 `node_modules/`를 보존하기 위해 임시 복사본에서 변경 전후 각각 클린 설치를 수행했다.

| 검사 | 변경 전 | 변경 후 |
| --- | --- | --- |
| `npm ci --no-audit --no-fund --prefer-offline --fetch-retries=0` | 통과, 332개 설치 | 통과, 330개 설치 |
| `node node_modules/typescript/bin/tsc --noEmit -p tsconfig.app.json` | 통과 | 통과 |
| `node node_modules/typescript/bin/tsc --noEmit -p tsconfig.node.json` | 통과 | 통과 |
| `npm run lint` | 통과, 오류 0개·Fast Refresh 경고 8개 | 통과, 동일한 8개 경고·신규 진단 없음 |
| `npm test` | 1건 통과 | 동일 테스트 1건 통과 |
| `npm run build` | 통과 | 통과 |
| `git diff --check` | 통과 | 통과 |

## 프로덕션 빌드 비교

변경 전후 `dist/` 파일 59개의 상대 경로, 바이트 크기, SHA-256이 모두 일치했다.

| CSS·JS 산출물 | 크기 (bytes, 전후 동일) | SHA-256 (전후 동일) |
| --- | ---: | --- |
| `assets/index-Ci_KuF1v.css` | 83,732 | `531A1C2CCC78ECB503B02EB7FDD86CF57591967C06AC50E6996AC5DF462CB05A` |
| `assets/index-Di9Mxdkg.js` | 367,118 | `A6A9E25F7E377F8D2BD1FEB8712B068AF75A22CF70D75A047EB67135856BCE6B` |

## 수정 파일

- `package.json` — 승인된 직접 의존성 두 개 제거
- `package-lock.json` — npm으로 직접 선언과 lockfile 동기화
- `docs/PHASE_06A_DEPENDENCY_CLEANUP_REPORT.md` — 검증 및 빌드 비교 기록

## 남은 위험

동일한 빌드 산출물로 코드·CSS·자산 수준의 회귀가 없음을 확인했다. 브라우저에서 시각이나 상호작용은 재검증하지 않았다. 개발 작업 트리의 기존 설치본은 유지했으므로 현재 lockfile 기준의 설치본이 필요할 때 `npm ci`로 맞춘다. 이번에는 보안 감사를 실행하지 않았다.

추천 커밋 메시지 `chore(deps): remove unused validation dependencies`
