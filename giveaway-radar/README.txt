경품 레이더 · 독립 웹앱(PWA) 배포팩
=====================================

[들어 있는 파일] (모두 이 폴더 바로 아래에 있어요)
  index.html              앱 본체 (data.json을 못 읽어도 내장 데이터로 열려요)
  data.json               응모 목록·발표 일정 데이터 ← 매일 바꾸는 파일은 이것 하나!
  manifest.json           앱 이름·아이콘·전체화면 설정
  sw.js                   오프라인 캐시 (data.json은 항상 최신을 먼저 받아요)
  icon-192.png / icon-512.png / icon-512-maskable.png / icon.svg   앱 아이콘
  README.txt              이 안내문

[매일 업데이트하는 방법]
  1. data.json만 새 내용으로 바꿔서 같은 Netlify 프로젝트에 다시 올려요 (Deploys → Drop new files / zip 다시 드래그).
     * data.json의 "updated"(예: 2026-12-25), "updatedLabel"(예: 2026-12-25 기준)도 함께 바꿔 주세요.
  2. 앱은 열릴 때마다 data.json을 새로 읽어요. 그래서 data.json만 바꾸면 앱 화면이 바로 최신이 돼요.
     (index.html 안의 내장 데이터는 인터넷이 없을 때만 쓰여요. 함께 바꾸고 싶으면 index.html의
      <script id="fallbackData"> 안 JSON을 같은 내용으로 바꾸면 돼요.)

[data.json 구조]
  items[]    : 응모 항목. kind = "applied"(응모 완료) | "direct"(직접 하기) | "hold"(보류)
               id, kind, agency, title, prize, deadline(YYYY-MM-DD|null), announce(YYYY-MM-DD|null),
               announceText, method, note, need, mins, url, source
  calendar[] : 발표·마감 일정. id, date(YYYY-MM-DD), kind("발표 확인"|"마감"), title

[사용자 기록은 어디에?]
  응모 체크(취소/완료)와 당첨 기록은 이 휴대폰 브라우저의 localStorage에 항목 ID별로 저장돼요.
  키: gr.status.<항목ID> = "done" | "todo",  gr.win.<항목ID> = {"date","prize","memo","title","agency"}
  → data.json을 바꿔도 사용자가 체크한 것과 당첨 기록은 지워지지 않아요.

[휴대폰 홈 화면에 앱처럼 설치]
  * 안드로이드 Chrome: 주소를 연 뒤 우측 상단 [앱 설치] 버튼, 또는 메뉴 ⋮ → "앱 설치"/"홈 화면에 추가"
  * 아이폰 Safari: 공유(↑) → "홈 화면에 추가"
  * PC Chrome: 주소창 오른쪽 설치 아이콘
