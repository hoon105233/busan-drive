# 부산 드라이브

부산 전체의 실제 도로를 달리는 가벼운 웹 3D 운전 게임이에요. 설치 없이 크롬에서 바로 실행돼요.

첫 버전에는 승용차 1대, 시동과 자동 6단, 운전석 시점과 실시간 사이드미러, 신호등, 다른 차, 낮·노을·밤이 들어 있어요.

모든 지역이 도로로 이어져 있어서 어디서 출발해도 부산 어디든 갈 수 있어요. 전체 지도(M 키)에서 길을 찍으면 그곳에서 출발해요. 산과 언덕은 보이지만 도로 자체는 다리와 터널 말고는 평평해요.

면허시험 탭에서는 2종 보통 장내 기능시험(경사로, 직각주차, 신호교차로, 가속, 돌발)을 보고, 주차 연습 탭에서는 직각·후면·전면·평행주차를 연습해요. 코스 치수와 채점은 도로교통법 시행규칙 별표 23·24를 따랐어요.

## 개발

```
npm install
npm run dev     # 로컬에서 실행
npm run build   # docs/ 에 빌드 (GitHub Pages가 이 폴더를 보여 줘요)
```

- `src/` 게임 코드 (three.js). 시험장은 `course.js`(도로·그림), `exam.js`(진행·채점), `exam-ui.js`(화면)
- `tools/` 지도 데이터를 만드는 스크립트. 쓰는 법은 `build_map.py` 첫머리에 있어요
- `docs/map/` 만들어 둔 지도. `city.bin`은 부산 전체 도로망, `t/`는 달리면서 불러오는 1.5km 칸
- `docs/index.html`, `docs/style.css` 화면과 디자인

## 데이터 출처

- 도로, 건물, 토지: © OpenStreetMap contributors, Overture Maps Foundation (ODbL)
- 차로 수, 차로별 방향, 이정표: OpenStreetMap 태그 (ODbL). 태그가 없는 길의 차로 수는 이웃 구간과 도로 등급으로 추정했어요
- 지형: Terrain Tiles, AWS Open Data (SRTM 등)
- 글꼴: Do Hyeon, IBM Plex Sans KR, DSEG (SIL OFL)
