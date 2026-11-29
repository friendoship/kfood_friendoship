# 한식 대작전 (K-Food 대작전) — 작업 인수인계

이 저장소가 게임 원본이자 실제 사이트입니다: https://friendoship.github.io/kfood_friendoship
`main`에 올리면 GitHub Pages로 바로 배포돼요.

## 사용자(사장님)와 일하는 규칙
- 사용자는 한국어로 짧고 편하게(오타 많음) 말해요. 답도 **쉬운 한국어**로, 개발 용어 대신 화면에서 보이는 말로 설명하기.
- **업로드 규칙(B)**: 사용자가 「올려줘」「업로드해줘」「다 하면 올려줘」처럼 말했을 때만 `main`에 push. 그 말이 없으면 작업·테스트까지만 하고 "올려줘 하시면 올릴게요"라고 묻기.
- 사용자 데이터는 절대 날리면 안 됨: 업데이트해도 휴대폰 번호 기준 계정·가게·친구·옷이 그대로 유지돼야 해요 (S 저장 구조를 바꿀 땐 migrate/merge 호환 유지).
- 실제 연예인 이름, 저작권 있는 노래 금지. 아이폰 이모지만으로 뜻 전달하지 말고 한글 글씨로 설명 붙이기.
- 팝업끼리 겹치지 않게, 버튼 글자 두 줄 안 되게, 가운데 정렬, 폰(390px 폭)에서 깨지지 않게.
- 디자인이 큰 변경이면 먼저 어떻게 할지 짧게 보여주고 확인받기.
- 실제 동네 가게(보문·염창·반포)는 사용자가 알려준 이름·메뉴 그대로 사용.
- 커밋 메시지에 모델 이름 넣지 않기.

## 파일 구조
- `index.html` — 게임 전체(약 2.3MB, 한 파일). three.js r128(cdnjs) + MQTT(멀티플레이).
- `version.json` — `{"b":"빌드번호"}`. index.html 안의 `const KFF_BUILD='빌드번호';`와 같아야 함. 다르면 접속 중인 사람이 안전한 순간(게임·한상·라방·동네 산책 중이 아닐 때)에 자동 새로고침돼 새 버전을 받음.
- `music/` — mp3 20곡 + `list.json` (곡 추가 시 list.json에 항목 추가).
- `dev/tests/` — Playwright 테스트(아래 참고). 공개되어도 문제없는 파일만.

## 배포(업로드) 방법
```bash
B=$(date +%Y%m%d%H%M%S)
sed -i "s/const KFF_BUILD='[^']*';/const KFF_BUILD='$B';/" index.html
echo "{\"b\":\"$B\"}" > version.json
git add -A && git commit -m "무엇을 바꿨는지 한국어로" && git push origin HEAD:main
```
(push 전에 반드시 문법 검사 + 테스트)

## 코드 작업 방식 (중요)
- 새 기능은 `/* ---------- v45: 中文 모드` 표시 **바로 앞에** 모듈로 추가해 왔음 (최근 v59~v66). 예: `/* v66 — ... */`.
- 기존 함수 바꾸기: `function` 선언은 `{const _x=fn;fn=function(){...;return _x.apply(this,arguments)}}`로 감싸기. `const`로 만든 함수는 재할당 불가 → 소스 문자열을 python으로 정확히 찾아 바꾸기(`assert s.count(a)==1`).
- 같은 함수가 여러 번 재정의된 경우가 많음(예: `makeRoom`은 3번, 마지막 것이 실제 사용). 바꾸기 전에 `grep`으로 모든 정의 위치 확인.
- 중국어 모드 사전 `ZH_DICT`(JSON, `const ZH_DICT=` … `;\nconst ZH_ON=` 사이)에 새 한국어 문구 번역 추가 가능.
- 문법 검사:
```bash
python3 -c "import re;s=open('index.html',encoding='utf8').read();open('/tmp/main.js','w').write(max(re.findall(r'<script>([\s\S]*?)</script>',s),key=len))" && node --check /tmp/main.js
```

## 주요 구조 (찾아볼 이름)
- 저장: 전역 `S`, `save()`, `migrate()`. 계정: 휴대폰 번호 기반 암호화 MQTT 백업 `accMqttPull/accMqttPush`, `mergeSaves`(기기·버전 합치기).
- 멀티: `HUB` (`HUB.on/emit/to/users`, `hubSelf()`), 동네 안은 `NET`. 내 옷 코드 `lookCode()/lookFromCode()`.
- 동네 데이터: `DIST`(동네·단계·메뉴 `M(id,이모지,이름,가격,'재료 순서')`), 산책 동물 가게 `ANI`(`A2/AQ`), 실제 가게 `LOCAL_SHOPS`.
- 요리: `showGame`, 새 주방 `K2`/`k2Add/k2Render/k2Finish/custTap`, 레시피 겹침 방지 `fixPrefix`, 재료 그림 `fiBuild/fiUrl/fiImg`.
- 푸드찡: `M3`, `m3Level/m3Find/m3Render/m3Tap`, 아이템 `PZI/pzInv`.
- 한상 차리기(루미큐브식): `HSG/HSW`, `hsRender/hsNew/hsAiTurn`, 채팅 `hsChatSend`, 메시지 `hsinv/hsacc/hsst/hsbye/hschat/hsreq`.
- 동네 산책: `showTown`, 미니맵 `drawMini/openBigMini`, 건물 안 `showRoom/makeRoom`(유저 `rpos`·채팅 `rchat`), 가게 오늘의 메뉴 `roomMenu/roomMenuSheet`.
- 경제: 창업 아이템 `SHOP_ITEMS`(🎫🔑📜), `addPermit`, 대출 `RATE/dailyInterest`, 자동영업 `autoRun`, 숙련도 `xpAdd/xpOk`, 아이템 도감 `openItems`(수집 레벨 → `interBonus` +2%/레벨).
- 옷장: `wardrobe()`, `STY2`(헤어·색), 특별 옷 `RARE`, 3D 헤어 모양은 `if(style==='bob')…` 근처.
- 음악: 합성 `playSong6`, 녹음곡 `RT/rtPlay`, 게임 음악 `gmStart/gmStop`.
- 자동 업데이트: `checkBuild()` 의 `safe()` 조건.

## 테스트 (Playwright)
```bash
npm i playwright   # 클라우드 환경엔 보통 이미 설치돼 있음
cd dev/tests && mkdir -p out && cd out
node ../sweep.js x    # 전체 동네 순회 (몇 분)
node ../hsfuzz.js x   # 한상 랜덤 플레이
node ../ck66.js x; node ../pz62.js x; node ../tw64.js x; node ../lv64.js x; node ../v60.js x
```
각 테스트 마지막 줄이 `no errors`면 통과. 스크린샷은 `out/`에 저장(커밋하지 않음). 화면 확인은 390×740 폰 크기.

## 최근까지 한 일 (2026-11)
- 반포 실제 가게(세화여고 앞): 애플떡볶이·리틀크레이지피자(레벨+산책), 한신치킨(산책). 보문(카페 뮬·밀거래·커피날에·불타는소금구이), 염창(봄담아·퐁퐁·프렌치쪽갈비)도 있음.
- 동네 버튼 배열: 미션·배달·푸드찡·한상 / 대출·마케팅·아이템·그룹 / 지도·튜토리얼·친구·옷장.
- 아이템 도감, 보유 가게 목록, 꾸미기→숙련도 가속, 사주 다시 입력, 여자 헤어 6종, 스페셜 옷 42종.
- 요리: 즉시 반응, 레시피 겹침 제거, 재료 모양 구분, 완성 칸 요리 버리기, 완성 안내를 주방 안내줄 자리에.
- 푸드찡: 버벅임·터치 개선, 2×2 네모, 이동 횟수 감소, 목표 설명, 클리어 창 가운데.
- 한상: 업데이트로 튕기지 않게, 이어하기, 채팅·@귓속말, 촘촘한 상, 사투리 효과음.
- 동네: 미니맵 유저/가게 이름, 건물 안 만남·채팅, 메뉴 매일 변경+보상·단골 도장, 다른 동네 목록(서울/지방·빨간 점).
- 라방: 초대 수락 시 바로 시청, 글 쓸 때 댓글 축소.

## 요청 기록
- 사장님이 지금까지 요청한 내용 전체 요약은 `HISTORY.md` 참고.

## 남은 아이디어 / 사용자에게 받을 것
- 다른 동네 레벨도 실제 가게로 채우기 → 사용자에게 동네별 실제 가게 이름·메뉴 받기.
