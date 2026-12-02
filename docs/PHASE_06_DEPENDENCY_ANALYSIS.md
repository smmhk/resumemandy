# Phase 6 — 의존성 최적화 분석

2026-12-02 · `migration/lovable-exit` · 분석 대상 `cc63b2b`의 Phase 5 상태

## 요약

우선 검토할 대상은 저장소에서 직접·간접 소비자를 찾지 못한 직접 선언 6개다. 애니메이션·차트·폼·Radix UI의 상당수는 현재 페이지에서 쓰이지 않지만 소스 파일이 여전히 import하므로, 패키지 제거에는 관련 파일의 보존 여부를 먼저 결정해야 한다. 또 React Query와 두 토스트 구현은 실제로 앱에서 초기화되므로 후보가 되더라도 사용자 동작 확인이 선행돼야 한다.

조사 시작 시 Phase 5 변경은 `15d1516` 위의 작업 트리에 있었고, 최종 Git 점검에서 기존 변경이 `cc63b2b`에 반영된 것을 확인했다. [Phase 5 기록](PHASE_05_CODE_QUALITY_REPORT.md)의 TypeScript 통과, ESLint 오류 0개·기존 경고 8개, 테스트 1건 통과, 빌드 통과를 검증 기준으로 삼았다. 이번 분석에서는 검사를 재실행하거나 제거 실험을 하지 않았다.

## 조사 방법과 의존성 수

TypeScript AST로 `index.html → src/main.tsx → src/App.tsx`의 정적 import와 re-export를 따라갔다. `@/`와 상대 경로를 TypeScript 설정으로 해석하고 타입 전용 import는 런타임 그래프와 구분했다. `src/`, `tests/`, 루트 설정의 동적 import, `require()`, `import.meta.glob`, CSS directive와 npm scripts도 확인했다. 조사한 현재 코드에서 동적 모듈 로더 호출은 발견되지 않았다. npm lockfile에서 일반·선택·peer 의존성 이름과 버전을 읽었으며, 설치된 모듈의 모든 내부 구현이나 저장소 외부 소비자는 조사하지 않았다.

| 항목 | 확인 결과 |
| --- | --- |
| 직접 production 선언 | 53개 |
| 직접 development 선언 | 19개 |
| npm lockfile | v3, root의 직접 선언은 `package.json`과 일치 |
| 잠금 설치 위치 | 프로젝트 자체를 제외한 415개. 직접 위치 72개, 나머지 343개는 전이·중첩·플랫폼별 항목 |
| lockfile 플래그 | `dev` 269개, `optional` 89개. 서로 중복될 수 있으며 현재 플랫폼의 실설치 수나 번들 모듈 수와는 별개 |
| 앱 소스 | `src/`의 TS·TSX·CSS 파일 96개 중 런타임 경로 34개와 경로를 따라 도달한 타입 모듈 1개. 나머지 61개에는 도달하지 않은 구현 60개와 ambient 선언 `src/vite-env.d.ts`가 포함됨 |
| 테스트 | `tests/portfolio-data.test.ts → src/data/portfolio-data.ts`. Node 24의 `node:test`, `node:assert`, 내장 TypeScript 지원 사용. 별도 테스트 패키지 없음 |

전이 의존성의 사례로 `@tanstack/react-query → @tanstack/query-core`, `react-dom → scheduler`, `vite → esbuild / rollup / postcss`가 있다. `@radix-ui/react-dialog`는 `cmdk`, `vaul`, `@radix-ui/react-alert-dialog`에서도 필요하다. 직접 선언 삭제가 설치 트리에서 같은 패키지의 완전한 제거를 뜻하지 않는다. 반대로 전이 hoisting으로 우연히 해석되는 import는 직접 사용 중인 패키지를 제거할 근거가 되지 않는다.

## 직접 production 의존성 53개

### 앱에서 도달하는 14개

| 패키지 | 확인 근거 및 권고 |
| --- | --- |
| `react`, `react-dom`, `react-router-dom` | **KEEP**. `src/main.tsx`, `src/App.tsx`, 라우트 UI의 렌더링과 SPA 탐색 |
| `lucide-react`, `date-fns` | **KEEP**. 페이지·공용 컴포넌트 아이콘, `src/components/sections/WorkSection.tsx`의 경력 날짜 포맷. `react-day-picker`도 `date-fns` peer를 선언 |
| `class-variance-authority`, `clsx`, `tailwind-merge` | **KEEP**. 활성 버튼·토스트 variant와 `src/lib/utils.ts`의 클래스 결합. 제거 시 variant·반응형 스타일에 영향 |
| `@radix-ui/react-slot`, `@radix-ui/react-tooltip` | **KEEP**. 버튼의 `asChild` 링크 합성과 앱의 TooltipProvider. provider 사용 범위는 별도 변경에서 검토 가능 |
| `@tanstack/react-query` | **REVIEW**. `src/App.tsx`에서 QueryClient와 provider 초기화. 소스에 `useQuery`, `useMutation`, `useQueryClient` 등의 소비자 미발견. 승인 후 provider와 함께 제거하면 초기화 및 전이 패키지 감소 가능. 모든 라우트·오류 경계와 빌드 확인 필요 |
| `@radix-ui/react-toast`, `sonner`, `next-themes` | **REVIEW**. `src/App.tsx`에서 Radix Toaster와 Sonner를 모두 마운트한다. 현재 표시 호출은 찾지 못했지만 Radix store를 구독하고 Sonner가 `next-themes`의 hook을 읽는다. 실제 앱의 `ThemeProvider.tsx`는 별도 Context와 `localStorage`를 사용하며 Next Themes provider 등록은 찾지 못했다. 제거·통합 시 시스템/저장 테마, 실제 알림 트리거, 접근성, 키보드 동작 검증 필요 |

### 도달하지 않는 소스가 직접 사용하는 36개

모든 경로는 `src/components/ui/` 기준이다. 권고는 **REVIEW**다. 해당 컴포넌트가 앞으로 사용할 UI 재료인지 확인하고, 제거가 승인된 모듈만 패키지와 함께 검토한다.

| 패키지 | 관련 파일 및 삭제 시 검증 |
| --- | --- |
| `gsap`, `@gsap/react` | `animated-sections-1.tsx`에서 GSAP, Observer, SplitText, `useGSAP` 사용. wrapper가 GSAP을 peer로 요구하므로 묶어서 평가. 전체 타입 검사와 스크롤·모션 확인 |
| `framer-motion` | `expand-on-hover.tsx`, `text-effect.tsx`에 실제 motion API 사용. 두 모듈의 보존 여부를 함께 결정. 애니메이션 및 CSS 회귀 확인 |
| `swiper` | `expand-on-hover.tsx`에 `swiper/css`와 effect-creative·pagination·autoplay CSS 세 개 import. JS 컴포넌트 사용은 없지만 CSS는 모듈 부하 시 적용될 수 있음. 데모 보존 시 CSS import만 먼저 검토하고 화면 비교 |
| `recharts`, `react-hook-form` | 각각 `chart.tsx`, `form.tsx`. 샘플 라이브러리를 유지하면 타입 검사에 필요. 삭제 승인 시 차트·폼 호출부와 남은 UI 타입을 확인 |
| `cmdk`, `vaul`, `embla-carousel-react` | 각각 `command.tsx`, `drawer.tsx`, `carousel.tsx`. dialog·drawer의 전이 Radix 사용, 캐러셀 CSS·키보드 동작을 고려 |
| `input-otp`, `react-day-picker`, `react-resizable-panels` | 각각 `input-otp.tsx`, `calendar.tsx`, `resizable.tsx`. 공용 모듈 사용자·타입 검사 확인. `calendar.tsx` 제거 시에도 활성 `date-fns`는 유지 |

다음 24개 항목은 `@radix-ui/react-` 접두사를 공유한다. 대부분 이름이 같은 UI 파일에서 import하며, 직접 소비자가 여러 개인 항목은 아래에 별도로 적었다. 묶음 삭제 전 해당 컴포넌트의 접근성·키보드 동작 및 의존하는 UI 제거 범위를 확인한다.

| Radix 패키지 접미사 | 관련 파일 |
| --- | --- |
| `accordion`, `alert-dialog`, `aspect-ratio`, `avatar`, `checkbox`, `collapsible`, `context-menu` | 각각 같은 이름의 `.tsx` |
| `dialog` | `dialog.tsx`, `command.tsx`, `sheet.tsx`. lockfile에 alert dialog, cmdk, vaul의 전이 경로도 존재 |
| `dropdown-menu`, `hover-card`, `menubar`, `navigation-menu`, `popover`, `progress`, `radio-group`, `scroll-area`, `select`, `separator`, `slider`, `switch`, `tabs`, `toggle`, `toggle-group` | 각각 같은 이름의 `.tsx`. `sidebar.tsx`는 별도로 separator와 sheet를 사용하고 `toggle-group.tsx`는 toggle 모듈을 사용 |
| `label` | `label.tsx`, `form.tsx` |

### production 선언의 나머지 3개

| 패키지 | 근거·효과·위험·필수 검증 | 권고 |
| --- | --- | --- |
| `@hookform/resolvers` | `form.tsx`는 `react-hook-form`만 import한다. 저장소에서 resolver import와 lockfile 내 역의존 선언을 찾지 못했다. 직접 선언과 관련 설치 트리 축소 예상. 저장소 외부의 예정된 폼 작업은 미검증. clean install, 타입, 테스트, 빌드 | **REMOVE** |
| `zod` | 소스·설정·테스트 import와 lockfile 역의존 선언 미발견. 기존 테스트는 Node 내장 assert 사용. 제거 효과는 설치·유지 관리 감소. clean install, 테스트, 빌드 | **REMOVE** |
| `tailwindcss-animate` | `tailwind.config.ts`가 직접 import. 현재 CSS 진입점에 `@config`가 없으나 `components.json`이 해당 설정을 가리킨다. 구성과 동시 정리 가능성이 있으나 shadcn 생성 흐름 및 상태별 클래스 손실 위험. CSS와 toast·tooltip·dialog 및 생성 워크플로 확인 | **REVIEW** |

## 직접 development 의존성 19개

| 패키지 | 근거·효과·위험·필수 검증 | 권고 |
| --- | --- | --- |
| `vite`, `@vitejs/plugin-react-swc`, `@tailwindcss/vite`, `tailwindcss` | npm dev/build/preview, `vite.config.ts`의 플러그인, `src/index.css`의 `@import "tailwindcss"`. 직접 Tailwind 4.0.0과 Vite 플러그인 4.1.14의 해석 경로가 있으므로 단순 중복으로 판단하지 않음 | **KEEP** |
| `typescript`, `@types/node`, `@types/react`, `@types/react-dom` | 두 TypeScript 검사, Node/Vite 설정 및 React/JSX 타입에 필요. 앱 테스트의 실행은 Node 내장 기능이 담당 | **KEEP** |
| `eslint`, `@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `typescript-eslint` | `npm run lint` 및 `eslint.config.js`. 기존 Fast Refresh 경고도 현재 정책의 일부 | **KEEP** |
| `@tailwindcss/postcss` | Vite는 `@tailwindcss/vite` 사용. `postcss.config.js`의 plugins가 비어 있고 다른 등록·역의존 선언 미발견. 두 번째 CSS 파이프라인 후보 제거로 트리 단순화. clean install과 생성 CSS 비교, Vite HMR 확인 | **REMOVE** |
| `autoprefixer` | 빈 PostCSS 설정, 별도 import 및 lockfile 역의존 선언 미발견. 직접 의존성 감소. 브라우저 호환 CSS 출력 비교와 production build 필요 | **REMOVE** |
| `@tailwindcss/typography` | `@plugin`·설정 등록과 소스의 `prose` 사용, lockfile 역의존 선언 미발견. 설치·설정 선택지 감소. CSS 비교와 홈·Style Guide 글 스타일 확인 | **REMOVE** |
| `tw-animate-css` | CSS `@import`·설정 등록 및 lockfile 역의존 선언 미발견. `animate-in` 등 클래스가 여러 컴포넌트에 있으므로 삭제 전에 출력 CSS와 toast·tooltip 상태 전환 확인 | **REMOVE** |
| `postcss` | 앱 직접 import 없음. Vite가 일반 의존성으로, Tailwind PostCSS 플러그인이 일반 의존성으로, Autoprefixer가 peer로 사용. 직접 선언 제거 효과는 제한적이며 설정 검색·해석 경로와 lockfile 재배치를 clean install 및 CSS 비교로 확인할 필요 | **REVIEW** |

**REMOVE는 총 6개**다. 우선 후보인 `@hookform/resolvers`, `zod`, `@tailwindcss/typography`, `autoprefixer`, `tw-animate-css` 다섯 개와, CSS 파이프라인 검증을 별도로 묶을 `@tailwindcss/postcss`다. 이 권고는 저장소의 조사 범위에서 소비자가 없다는 근거에 기반한다. 실제 제거 및 clean install을 통해 안전성을 확인하는 단계는 승인 후에 진행한다.

기존 `dist/`의 CSS 헤더는 Tailwind v4.1.14를 표시했으며, 확인한 `.prose`, `@keyframes enter`, `--tw-enter-opacity` 표식은 없었다. 이전 출력은 현재 작업 트리의 클린 빌드 증거로 사용할 수 없다. 또 Tailwind는 JS import 그래프에 없는 소스에서도 클래스 후보를 수집할 수 있으므로, 비도달 파일 삭제 이후 CSS 비교가 필요하다.

## 도달하지 않는 소스 및 도달하지만 중복 가능성이 있는 코드

아래 구현 60개는 앱 런타임 및 타입 경로에서 도달하지 않으며, 단위 테스트에도 연결되지 않는다. 현재 `tsconfig.app.json`은 `src/` 전체를 포함하고 ESLint도 전체 파일을 검사한다. **REVIEW** 항목은 예정된 기능과 내·외부 import를 재확인한 후 파일 묶음 단위로 판단한다.

| 파일 또는 묶음 | 근거, 기대 효과와 검증 | 권고 |
| --- | --- | --- |
| `src/components/timeline/{EducationTimeline,ExperienceTimeline,SpeakingTimeline,WritingTimeline,TimelineItem}.tsx` | 타임라인 상위 컴포넌트는 앱에서 import되지 않고 공유 TimelineItem만 내부 연결. 대체 구현 정리 가능. 경력·학력 데이터 렌더링과 반응형 레이아웃 확인 | REVIEW |
| `src/components/ui/{animated-sections-1,expand-on-hover,text-effect,slideshow,full-screen-section,scroller-1,button-1,spinner-1}.tsx` | 데모·독립 UI. scroller → button-1 → spinner-1 내부 연결. 제거 시 GSAP·Swiper·motion 의존성 및 외부 데모 이미지 참조를 줄일 수 있음. 동작·CSS 비교와 명세상 재사용 여부 확인 | REVIEW |
| `src/components/ui/{accordion,alert-dialog,alert,aspect-ratio,avatar,badge,breadcrumb,calendar,carousel,chart,checkbox,collapsible,command,context-menu,dialog,drawer,dropdown-menu,empty-state,form,hover-card,input-otp,input,label,menubar,navigation-menu,pagination,popover,progress,radio-group,resizable,scroll-area,select,separator,sheet,sidebar,skeleton,slider,switch,table,tabs,textarea,toggle-group,toggle}.tsx` | 43개 비도달 UI. command → dialog, form → label, sidebar → input·separator·sheet·skeleton, toggle-group → toggle 연결이 있다. 잔여 모듈의 import, TypeScript, CSS와 Style Guide를 확인한 뒤 작은 묶음으로 정리 | REVIEW |
| `src/hooks/useIntersectionObserver.ts`, `src/hooks/useScrollPosition.ts`, `src/components/ui/use-toast.ts` | 소비자 없음. 마지막 파일은 활성 `src/hooks/use-toast.ts`의 재내보내기. 파일 수와 중복 import 경로 감소. 타입·린트·활성 toast 경로 확인 | REMOVE |
| `src/hooks/use-mobile.tsx` | 비도달 `sidebar.tsx`가 사용. sidebar 보존 여부와 함께 판단하고 화면 폭 테스트 | REVIEW |
| `src/hooks/useActiveSection.ts` | `Index.tsx`가 호출하나 반환값을 사용하지 않는다. 스크롤 이벤트 등록과 상태 갱신 비용은 존재. 제거 시 내비게이션의 앵커, 스크롤 및 BackToTop 동작 확인 | REVIEW |
| `src/components/ThemeProvider.tsx`, `src/hooks/use-toast.ts`, `src/components/ui/toaster.tsx`, `src/components/ui/sonner.tsx` | 활성 경로에 포함된다. ThemeProvider의 클래스·저장 동작과 Radix store 구독을 보존한다. 토스트 통합과 테마 연동은 별도 범위로 검증 | KEEP |
| `src/lib/utils.ts`, `src/types/portfolio.ts`, `src/vite-env.d.ts` | 클래스 결합, 포트폴리오 데이터 타입, Vite ambient reference. 마지막은 import 그래프 밖이지만 TypeScript 전체 검사에서 로드 | KEEP |
| `src/assets/**/*.asset.json`, `.lovable/`, 기존 보고서 | 포인터 53개는 현재 갤러리의 런타임 import에서 빠졌고 원본 자산 식별·복구에 쓰인다. 역사 문서와 포인터를 유지한다. 향후 보존 기간·롤백 기준을 정한 뒤 별도 승인으로만 재검토 | KEEP |

## 우선순위와 검증·롤백

1. **P1 — 무참조 직접 선언**. 승인 후 `@hookform/resolvers`, `zod`를 먼저 평가한다. CSS 후보 4개는 별도 변경으로 다루고 lockfile diff의 선택·peer 항목과 빌드 CSS를 비교한다. `postcss`와 `tailwindcss-animate`는 조합별 근거가 확보될 때만 후속 검토한다.
2. **P2 — 비도달 소스**. 미사용 hook과 재내보내기부터 검증하고, 차트·폼·애니메이션·Radix UI는 유지할 모듈 목록을 먼저 확정한다. 각 묶음마다 남은 소스의 모든 import를 재검사하고 그 묶음에만 필요한 패키지를 정리한다.
3. **P3 — 활성 provider**. 소비자가 없는 것으로 보이는 React Query부터 앱 라우트와 오류 처리를 검증한다. Toast와 theme은 기존 로딩 상태 및 상호작용을 확인한 후 별도로 판단한다.

승인 후 작업 복사본에서 `npm ci`, `npx --no-install tsc --noEmit -p tsconfig.app.json`, `npx --no-install tsc --noEmit -p tsconfig.node.json`, `npm run lint`, `npm test`, `npm run build`, `git diff --check`를 변경 전후 비교한다. 타입·테스트·빌드는 성공하고 기존 경고 외 새 진단이 없어야 한다. 빌드 CSS/JS 크기와 CSS selector를 비교하고, 홈·`/style-guide`·404, 모바일·데스크톱, 링크, 테마, HMR과 갤러리의 초기 3장·전체 50장·키보드 탐색을 확인한다. 설치 수·시간과 번들 변화는 실측한다. 이미 번들 밖인 패키지 삭제의 주된 이점은 유지 관리와 설치 범위 감소다.

변경 단위별로 manifest·lockfile·관련 소스의 이전 상태를 함께 보존한다. 검증 실패 시 승인된 작업 범위만 원복하고 같은 lockfile로 `npm ci` 및 핵심 검사를 재실행한다. Phase 5의 사용자 변경, Lovable 원본 포인터 및 역사 문서는 롤백 과정에서도 보존한다. 이번에는 이 보고서만 추가했다.
