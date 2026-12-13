# 테크민턴 리그·대회 — 독립 웹앱

아이패드·폰·PC에서 같이 쓰는 **태전테크민턴 리그·대회** 운영 앱입니다.
화면은 GitHub Pages로 열리고, 대회 자료는 Firebase Realtime Database(`league_state`)에 저장되어
한 기기에서 점수를 넣으면 다른 기기 화면이 **새로고침 없이** 따라옵니다.

- 주소: https://caran-tech.github.io/techminton-league/

## 쓰는 방법

| 모드 | 할 수 있는 것 | 켜는 법 |
| --- | --- | --- |
| **관람 모드** (기본) | 조 편성·순위·예선 표·본선 대진표·결과를 실시간으로 보기 | 그냥 열면 됩니다 |
| **운영진 모드** | 참가자 선택, 조 편성, 대회 시작, 점수 입력·수정, 급수·명단 변경 | 오른쪽 위 `🔒 운영진` → PIN 입력 |

- PIN을 넣은 기기만 조작할 수 있고, 그 상태는 그 기기에만 남습니다(`localStorage`).
- 다시 누르면 `🔓 운영진 ON` → 잠금으로 돌아갑니다.
- 진행 중인 입력(준비 화면의 초안, 보고 있는 대회·조 탭)은 기기마다 따로 보관합니다(`sessionStorage`).


## 📺 독립 점수판 (대회와 연결 없음)

상단 바의 `📺 점수판` 버튼으로 여는 **종이 점수판 대체용** 화면입니다. 대회·예선·본선·스위스 자료나
Firebase(`league_state`)와 섞이지 않고, 그 기기의 `localStorage`(`techminton_free_scoreboard_v1`)에만 저장됩니다.

- `A팀` vs `B팀` `0:0`으로 시작, 점수 제한 없음 — 카드 탭·↑ 스와이프 `+1`, ↓ 스와이프·`↩ −1` 버튼 `−1`
- `🔄 좌우` — 카드 자리와 색(빨강·파랑)이 팀을 따라 이동
- `🏁 경기 종료` — 지금 점수를 `1경기`, `2경기`…로 기록하고 `0:0`으로 새 경기 시작(0:0은 기록하지 않음)
- `📋 기록 보기` — 기록 확인·비우기 / `↺ 0:0` — 현재 점수만 초기화 / `⛶` 전체화면(안드로이드는 가로 고정)
- 팀 이름 박스를 눌러 이름 변경

점수판은 대회 진행 화면과 별개라서, 대회 화면을 보는 기기와 점수판을 쓰는 기기가 달라도 됩니다.

## 홈 화면에 설치 (PWA)

- **아이패드/아이폰(Safari)**: 공유 → 홈 화면에 추가
- **안드로이드(Chrome)**: 메뉴 → 앱 설치
- 설치하면 주소창 없이 꽉 찬 화면으로 열립니다.

## 자료가 있는 곳 (Firebase Realtime Database → `league_state`)

학생 명단은 이 저장소(공개)에 넣지 않습니다. 전부 Firebase에만 있습니다.

| 키 | 내용 |
| --- | --- |
| `techminton_league_base_roster` | 체육관 원생 명단 `[{id,name,part,grade,tag}]` |
| `techminton_league_schools_base` | 방과후학교 명단 `[{name,day,classes:{'A반':{time,list:[[번호,이름]]}}}]` |
| `techminton_league_comps` | 대회 목록(인덱스) |
| `techminton_league_comp:<id>` | 대회별 참가자·조·대진·점수 |
| `techminton_league_grades` / `_gender:<id>` | 급수·성별 |
| `techminton_league_adj` / `_h2h` | 개인 핸디 보정·맞대결 핸디 |
| `techminton_league_history` | 지난 대회 결과 |

## 파일

- `index.html` — 앱 전체(화면·규칙·Firebase 연결)
- `manifest.webmanifest`, `icon-192.png`, `icon-512.png` — 홈 화면 설치용
- `sw.js` — 인터넷이 끊겼을 때 마지막 화면을 보여 주는 서비스 워커

## ⚠️ 보안 참고

지금 Firebase 규칙은 누구나 읽고 쓸 수 있는 상태이고, 운영진 PIN도 화면 코드에 들어 있어
**주소를 아는 사람이면 볼 수 있습니다**(관람/편집 잠금은 실수 방지용 장치입니다).
학생 명단을 지키려면 Firebase 규칙에 인증(익명 로그인 + 허용 목록, 또는 운영진 계정)을 넣고
PIN 대신 그 인증을 쓰는 것을 권합니다.
