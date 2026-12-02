# Phase 6B — CSS 의존성 정리

2026-12-02 · `migration/lovable-exit` · 기준 커밋 `368efa1`

## 요약

승인된 CSS 관련 직접 development 의존성 네 개를 제거했다. 격리 복사본에서 하나씩 npm으로 제거하고 매 단계 프로덕션 빌드를 기준선과 비교했다. 최종 클린 설치 후 빌드까지 `dist/`의 파일 59개가 경로, 바이트 크기, SHA-256까지 일치했다.

## 사용 확인 및 제거 근거

[Phase 6 분석](PHASE_06_DEPENDENCY_ANALYSIS.md)과 [Phase 6A 결과](PHASE_06A_DEPENDENCY_CLEANUP_REPORT.md)를 검토했다. 앱·UI·테스트의 import와 CSS directive, npm scripts, Vite·PostCSS·Tailwind 및 shadcn 설정을 다시 검사했다. 네 후보를 참조하는 일반·선택·peer 역의존 선언은 기준선 lockfile에서 발견되지 않았다.

| 제거 패키지 | 잠금 버전 | 재확인 근거 |
| --- | --- | --- |
| `@tailwindcss/postcss` | 4.0.0 | `postcss.config.js`의 plugins는 비어 있고, `vite.config.ts`는 `@tailwindcss/vite`와 React SWC를 등록한다. |
| `@tailwindcss/typography` | 0.5.16 | 소스에서 `prose` 사용이나 플러그인 등록을 발견하지 못했다. shadcn의 `components.json`이 가리키는 `tailwind.config.ts`에도 등록돼 있지 않다. |
| `autoprefixer` | 10.4.21 | PostCSS 설정 또는 별도 스크립트에서 로드되지 않는다. 프로덕션 CSS의 벤더 접두사를 포함한 전체 바이트가 동일했다. |
| `tw-animate-css` | 1.4.0 | CSS import나 plugin 등록이 없다. UI에 기존 상태 애니메이션 클래스 문자열이 남아 있으므로 출력 CSS를 비교했다. 기준선과 제거 후 모두 `.animate-in` 선택자가 없고 `.animate-pulse`와 `pulse` keyframes가 있다. |

`tailwindcss` 4.0.0, `@tailwindcss/vite` 4.1.14, `tailwindcss-animate` 1.0.7, `postcss` 8.5.6은 직접 선언과 해당 lockfile 레코드를 그대로 보존했다. CSS 진입점 `src/index.css`의 `@import "tailwindcss"`, 레거시 설정의 `tailwindcss-animate` import, Vite의 `postcss` 전이 사용도 그대로다. shadcn 설정이나 UI source는 변경하지 않았다.

## 인벤토리와 lockfile

| 항목 | 이전 | 이후 |
| --- | ---: | ---: |
| 직접 production | 51 | 51 |
| 직접 development | 19 | 15 |
| 직접 의존성 합계 | 70 | 66 |
| root 제외 lockfile 항목 | 413 | 382 |
| 직접 위치 외 lockfile 항목 | 343 | 316 |
| Windows 클린 설치 패키지 수 | 330 | 309 |

격리 복사본에서 `npm uninstall --no-audit --no-fund --prefer-offline --fetch-retries=0 <package>`를 네 번 실행했다. lockfile에서 직접 항목 네 개와 함께 필요가 없어진 전이·플랫폼 항목 27개가 정리됐다. `browserslist`와 루트 `lightningcss` 항목이 이에 포함된다. Tailwind 내부에 필요한 중첩 `lightningcss` 1.30.1은 남아 있다. 새 lockfile 항목이나 기존 항목의 버전·메타데이터 변경은 없었으며, root의 의존성 선언과 `package.json` 일치를 검사했다. 제거 후보가 갱신된 lockfile의 직접·전이·peer 경로에 남아 있지 않음도 확인했다.

## 검증 결과

Windows, Node.js 24.16.0, npm 11.13.0에서 검증했다. 기준선 및 최종 상태에서 동일한 격리 환경에 각각 클린 설치했고, 원래 작업 폴더의 `node_modules/`는 건드리지 않았다.

| 검사 | 기준선 | 최종 |
| --- | --- | --- |
| `npm ci --no-audit --no-fund --prefer-offline --fetch-retries=0` | 통과, 330개 | 통과, 309개 |
| `node node_modules/typescript/bin/tsc --noEmit -p tsconfig.app.json` | 통과 | 통과 |
| `node node_modules/typescript/bin/tsc --noEmit -p tsconfig.node.json` | 통과 | 통과 |
| `npm run lint` | 오류 0개, Fast Refresh 경고 8개 | 동일한 진단 8개, 신규 경고 없음 |
| `npm test` | 1건 통과 | 1건 통과 |
| `npm run build` | 통과 | 후보별 4회 및 최종 클린 설치 후 통과 |
| `git diff --check` | 통과 | 통과 |

## 빌드 및 CSS 비교

CSS `assets/index-Ci_KuF1v.css`는 83,732 bytes, JS `assets/index-Di9Mxdkg.js`는 367,118 bytes로 일치했다. 전체 파일 인벤토리는 아래 부록에 있다. PostCSS로 출력 CSS를 파싱했고 양쪽이 바이트 단위로 동일함을 확인했다. rule 노드 949개, transition 관련 선언 38개, animation 관련 선언 1개, `pulse` keyframes, `.text-display`, `.transition-colors` 및 미디어 조건 9종이 유지됐다. 조건에는 40·48·64·80·96rem, 768·1024px, hover 및 dark 선호도가 포함된다.

## 브라우저 회귀

Headless Chrome에서 Vite Preview와 개발 서버를 별도 프로세스로 실행했다. 브라우저 평가는 DOM·computed style·키보드·콘솔에 근거한다.

| 항목 | 결과 |
| --- | --- |
| 홈, `/style-guide`, NotFound | 통과. 각 화면이 렌더링됐고 Style Guide와 404에서 홈으로 돌아가는 링크가 동작했다. |
| 데스크톱·모바일, typography | 1440×900 및 390×844에서 가로 overflow가 없었고, 홈 제목의 계산된 글자 크기 64px 및 44px를 확인했다. Style Guide에 Typography 영역이 렌더링됐다. |
| 테마 | 임시 브라우저 저장소의 dark·light 값 및 에뮬레이션한 OS dark 선호도로 초기화할 때 해당 루트 클래스가 적용됐다. 실행 중 OS 설정 변경이나 전용 테마 토글의 동작은 검사하지 않았다. |
| 내비게이션·스크롤·transition | 대표 프로젝트 링크가 앵커로 이동했고 Back to Top이 상단으로 돌아갔다. 내비게이션 링크의 계산된 color transition과 0보다 큰 duration을 확인했다. 개별 애니메이션의 프레임은 비교하지 않았다. |
| 갤러리 및 키보드 | 초기 썸네일 3장, 펼친 상태 50장, 다시 접은 상태 3장을 확인했다. 라이트박스에서 50장을 순서대로 열어 이미지 디코딩을 확인했다. ArrowLeft·ArrowRight 순환, Escape 닫기, Mancouver 이미지 열기·닫기가 동작했다. |
| 콘솔 | 최종 Preview에서 의도된 NotFound 로그가 한 건 발생했다. 이 외 런타임 예외, console error, 네트워크 오류는 관찰되지 않았다. 최종 개발 서버 검사에도 오류가 없었다. |
| Vite HMR | 격리 복사본의 Style Guide 제목을 임시 편집하자 전체 페이지 reload 없이 브라우저에 반영됐다. 편집은 원복했다. |

첫 검사에서는 한 Node 프로세스에서 Preview를 시작한 뒤 개발 서버를 띄웠을 때 `_jsxDEV is not a function`이 발생했다. 각각 별도 프로세스로 띄우고 개발 의존성을 재최적화한 재검사에서는 재현되지 않았다. 실기기와 다른 브라우저의 시각 비교는 수행하지 않았다.

## 수정 파일

- `package.json` — 승인된 직접 development 의존성 네 개 제거
- `package-lock.json` — npm으로 동기화하고 사용되지 않는 전이 항목 정리
- `docs/PHASE_06B_CSS_DEPENDENCY_CLEANUP_REPORT.md` — 검증 결과 및 빌드 기준선 기록

## 남은 위험과 후속 백로그

- 운영 호스팅 환경과 다른 브라우저·실기기에서의 확인은 이번 검사 범위 밖이다. npm 보안 감사도 실행하지 않았다.
- `postcss` 직접 선언과 레거시 Tailwind 설정·`tailwindcss-animate`는 shadcn 생성 경로를 별도로 확인한 뒤 평가한다.
- 비도달 UI·GSAP·Framer Motion·Swiper·Recharts·폼·Radix 묶음과 미사용 hook은 보존 기준과 CSS 스캔 영향을 정한 후 검토한다.
- React Query, 토스트·테마 provider 중복 가능성과 Fast Refresh 경고 8개는 동작별 검증이 필요한 별도 과제로 남긴다. Lovable 복구 포인터와 역사 문서도 보존한다.

추천 커밋 메시지 `chore(deps): remove unused CSS tooling dependencies`

## 부록 — 프로덕션 빌드 인벤토리

아래는 `dist/` 기준 상대 경로다. 모든 항목은 기준선과 최종 빌드에서 동일하다.

| 파일 | Bytes | SHA-256 |
| --- | ---: | --- |
| `assets/index-Ci_KuF1v.css` | 83732 | `531A1C2CCC78ECB503B02EB7FDD86CF57591967C06AC50E6996AC5DF462CB05A` |
| `assets/index-Di9Mxdkg.js` | 367118 | `A6A9E25F7E377F8D2BD1FEB8712B068AF75A22CF70D75A047EB67135856BCE6B` |
| `favicon.ico` | 7645 | `29A40D56580A5366083461297773DBF146EC043D1156F432F5472CB3487F506B` |
| `images/charlie-chocolate-screenshot.png` | 755829 | `1BEBE232BC9CBECA303A275A5A481FBA158057C8774ED25CAACBA73962DC1308` |
| `images/entrepreneurship-slide-1.jpg` | 175593 | `E3E27F02801F01ABDEE394E0217A2A70016F2BDE92248DA94A5F43BF7507AB0C` |
| `images/entrepreneurship-slide-10.jpg` | 151561 | `1C93CF42C24C2BAA526ADFCCD0CB31D00E62162453E0DEC754F3DEADB83B1006` |
| `images/entrepreneurship-slide-11.jpg` | 60919 | `037CA2629311E19D1B685142B9EE7399B49369E3FDC43F777E4D6F4C1CE01EFB` |
| `images/entrepreneurship-slide-12.jpg` | 91450 | `620235955E700DA7EA5F9740BCB5D95B7AF3DF8D74B2257B86D2CEF1B8E83761` |
| `images/entrepreneurship-slide-13.jpg` | 178530 | `CB28FD1D068D0C83B7BE34256D882562ADD3FA3E2CDA1506D9A890E03E92F8BD` |
| `images/entrepreneurship-slide-14.jpg` | 155967 | `37EE0EF82D106DBA66FD20EE16D721B278C068451C4ED5FB0D799DB73AC0B6B1` |
| `images/entrepreneurship-slide-15.jpg` | 201519 | `A822E1B6F01419DCF662E965C49FDA6C61029EDA83698ED1A77EE979C5C61A0E` |
| `images/entrepreneurship-slide-16.jpg` | 181568 | `CFA14D36E2A1DFDF8B2D5391A6F89D4DCFC4D8100C9703B98BCFFD3FC990D510` |
| `images/entrepreneurship-slide-17.jpg` | 94793 | `3214E07E55481CC30F4BA1A63C42F8E00048D5E68C227D461FEC7C241125881D` |
| `images/entrepreneurship-slide-18.jpg` | 123234 | `143A1FF83FC6143E51A827F6198191EF1165D02DEA33800AE871038A97BCA949` |
| `images/entrepreneurship-slide-19.jpg` | 84913 | `210ED32831AB407AB0FA2F71D832E19CC06AD1FB5D1CCA18103E48E10345F7C2` |
| `images/entrepreneurship-slide-2.jpg` | 87463 | `E49F324D8A97116E8C400A20D8027AA5EE26CFCA3B00AA755D0348D6BA5519AC` |
| `images/entrepreneurship-slide-20.jpg` | 119743 | `168E234A04AFE29DAE1EB1F1AB02EDAE86BD6FB4A576B4EFCD502CAF4F3D4CEA` |
| `images/entrepreneurship-slide-21.jpg` | 166441 | `E0663558587F25D7102877BC263D9CF8955135B8DD4DFAEF3A39BB809EEF17B0` |
| `images/entrepreneurship-slide-22.jpg` | 169796 | `6297C2676FDE3D2B124DCA53A7C8507EC0C81A441C960AF86BB3373FF0BEF64C` |
| `images/entrepreneurship-slide-23.jpg` | 124172 | `72203A5889E417B20FB29D39E506C64B5B145D538E3BAF5C99AD048986022FB6` |
| `images/entrepreneurship-slide-24.jpg` | 149208 | `839DD3E500B2A957BE061C85D5E65949E8B9B12D903317C8A0E31892C08CAE43` |
| `images/entrepreneurship-slide-25.jpg` | 147200 | `D1A1A1796C5EDA98AD2AACD38EE49BF5A2F6BF052DBC0DD4971D58F946CE00E6` |
| `images/entrepreneurship-slide-26.jpg` | 156384 | `E83C857D48A247424075A7674ED6970F663885A9FE43830FD526D01DDCEAE758` |
| `images/entrepreneurship-slide-27.jpg` | 195637 | `22C7A5FED5C84367CFA30666308E46A1B731FECA2BC53AA2DBA74F5C2B86BA3F` |
| `images/entrepreneurship-slide-28.jpg` | 104234 | `5B8C83E066D073F8C3C61067D465FF16BE5B71C59E341969B0B5A071954E33A1` |
| `images/entrepreneurship-slide-29.jpg` | 86632 | `5F9BD7F2C456CB229AD821AEA7EB69B86F29413E1DCE6FE14E32E2185299A6D4` |
| `images/entrepreneurship-slide-3.jpg` | 64662 | `50E40E1117381DD457FA50A18DDDDE8B52D894A02718716F7E3E78912D47FDFF` |
| `images/entrepreneurship-slide-30.jpg` | 195624 | `CD3A60134D0B57939EE670FBDA5A93C868A8AADB946DDBBC38D58BB571E5C00F` |
| `images/entrepreneurship-slide-31.jpg` | 225907 | `D6BC48F3DC0BA797530248AD3BC38CCCAD8C086E96B0F473C2941CE7BA853E72` |
| `images/entrepreneurship-slide-32.jpg` | 78706 | `6102B0E3D37DAFA6CEF275FD127C67C7A061103039938E020EF027DDD2B0EBBC` |
| `images/entrepreneurship-slide-33.jpg` | 227945 | `57C874AEF71281C588326ECD759784A4841C5AE8504D172C5338689E92AEA1C4` |
| `images/entrepreneurship-slide-34.jpg` | 175224 | `15BFEF237F3C9C82B06742768166CB2A255D9323CA2B4F3F9D226ED770D59725` |
| `images/entrepreneurship-slide-35.jpg` | 147199 | `A66F971D885B7CB9157F40E76B891BD0B46B5D4CE1C0825670BD0AB9C5B67F16` |
| `images/entrepreneurship-slide-36.jpg` | 74966 | `E0D23A2ED8C5156BA17EE306FE8FD83EF8C2B5D515879EBB81E060CF239960DB` |
| `images/entrepreneurship-slide-37.jpg` | 217877 | `58CA251C25DF5207041A72D7F5AA04F6F878E2AA2126E296BB08B712E8D4F934` |
| `images/entrepreneurship-slide-38.jpg` | 107828 | `CF7FADA5C3F33FF300BB94A6E647EF5A55710D16D1554233555AAAE7B8B59947` |
| `images/entrepreneurship-slide-39.jpg` | 198986 | `8E9A745A7FF1A0DE84EBF06C49CA094000034F164DDC923CFED09D051426FE51` |
| `images/entrepreneurship-slide-4.jpg` | 136056 | `F58816B5E9BA217846DC00E2B783C9C47B720721DCB71FB3FAC7A2A248F1AE10` |
| `images/entrepreneurship-slide-40.jpg` | 192452 | `0FCA20EDD747FA659AE0756B4014867D9C732F17616CF6C2FA4C15C343ADFFFE` |
| `images/entrepreneurship-slide-41.jpg` | 52198 | `959D34C989CC85791DDE86D12D92166EEC6BD00427A1BA6C4D35E95915439FD6` |
| `images/entrepreneurship-slide-42.jpg` | 93876 | `A9F4348B2BB83BD7C3C68BA71B7ED6B5D5AF7D29DC077CEAF2B80D42FE0B3092` |
| `images/entrepreneurship-slide-43.jpg` | 93523 | `8C45E67348AEDC1C82F090A76E104F38ACFF5AB5C52E61E870E4E9CB84FD50DE` |
| `images/entrepreneurship-slide-44.jpg` | 100036 | `5AF2C80A016C71261D34AC7A6DF4C21E887340222357F668A5CE810DEE417BCA` |
| `images/entrepreneurship-slide-45.jpg` | 99263 | `59BB8C5D80362436C4972C977E42353F80808E249776D295181555FBF94D0D9F` |
| `images/entrepreneurship-slide-46.jpg` | 247502 | `858414E23441E42BD4C791B403F51B524661ABDD43632A7D82F45FCCD6414F3F` |
| `images/entrepreneurship-slide-47.jpg` | 48924 | `FC5BF8D085E75B5C9E468FD641718179C33A7B78A8876C77FBDD41324BB8937B` |
| `images/entrepreneurship-slide-48.jpg` | 63151 | `3624607B8B62250E64D0CA834192D4A31CEEEE8D6F1CE00BF1482A54F592D170` |
| `images/entrepreneurship-slide-49.jpg` | 85312 | `60D3C272E9914F186830169ACCCEE4E0BFD5C4A587C12EF9F8371508C7809857` |
| `images/entrepreneurship-slide-5.jpg` | 60117 | `1C4B97CC42A2B8E859DB3A6AD5C8BE753BFEF4C3E69EB87FB00D700FA9CF771B` |
| `images/entrepreneurship-slide-50.jpg` | 75527 | `0B6508589B05CFE5B1DE6A360326D57F21ECAB9405EA459118000499F0609E08` |
| `images/entrepreneurship-slide-6.jpg` | 53141 | `9FD97F616B884C82BF6A30DF3AD9A0449CACF742FABBD021CE82E0A1AD8154BB` |
| `images/entrepreneurship-slide-7.jpg` | 148132 | `4DE9753D23E73BE9B7A9D5F15CC340F9845FEE635F43DDCD02A245D40F4434FD` |
| `images/entrepreneurship-slide-8.jpg` | 159964 | `49F07FF4397FF9E149B2614BB6F072E25EDA334489618E1C7170EB9A37DDAE23` |
| `images/entrepreneurship-slide-9.jpg` | 150972 | `B096D0CC1347C9F363EE1EE80E43A5FA4345B541DF1682BAB937B361A31CFB4E` |
| `images/mancouver-home.png` | 138204 | `D7A8E8F9ACAC46354A2A15AC1108B31CAD2C931022910B145D8255E07D584FB8` |
| `images/Mandy (1).png` | 1151187 | `B5E864004408CE16F2748D27B841C31F1B234B3AD0BC35712B12D4EA8FB2F1BE` |
| `index.html` | 2679 | `22DCE5D8C27A4E3D031B4D46094DF7A4ED77C6D4F97E49F33D0700A24ACE9150` |
| `placeholder.svg` | 3253 | `64BADF7AABDA0B9630B87020FFB6095CB858CCBCF66B355C2AA08B1063954D3B` |
| `robots.txt` | 174 | `52710C261D851BC1AD35604017862F2A8444E7A0F02CD7B8B49E3BA92E6D4CEA` |
