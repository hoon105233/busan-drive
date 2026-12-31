# 부산 드라이브

해운대와 광안리의 실제 도로를 달리는 가벼운 웹 3D 운전 게임이에요. 설치 없이 크롬에서 바로 실행돼요.

첫 버전에는 승용차 1대, 시동과 자동 6단, 운전석 시점과 실시간 사이드미러, 신호등, 다른 차, 낮·노을·밤이 들어 있어요.

## 개발

```
npm install
npm run dev     # 로컬에서 실행
npm run build   # docs/ 에 빌드 (GitHub Pages가 이 폴더를 보여 줘요)
```

- `src/` 게임 코드 (three.js)
- `tools/` 지도 데이터를 `public/busan.bin`으로 만드는 스크립트
- `docs/index.html`, `docs/style.css` 화면과 디자인

## 데이터 출처

- 도로, 건물, 토지: © OpenStreetMap contributors, Overture Maps Foundation (ODbL)
- 지형: Terrain Tiles, AWS Open Data (SRTM 등)
- 글꼴: Do Hyeon, IBM Plex Sans KR, DSEG (SIL OFL)
