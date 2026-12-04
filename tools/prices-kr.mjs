// 국내 필름 가격 기록 (35mm 36컷 1롤, 다나와 상품 페이지의 '최저가', 배송비 제외).
// 갱신 방법: 각 상품의 다나와 페이지에서 최저가를 확인해 hist 맨 끝에 [날짜, 가격]을 추가합니다. 지운 기록은 되살리지 않습니다.
// slug: 사이트 필름 페이지(없으면 null). pcode: prod.danawa.com/info/?pcode=… . cp: 쿠팡 파트너스 링크(가입 후 채움, 비어 있으면 표시 안 함).
export const KR_SRC = {name: '다나와 가격비교', url: 'https://prod.danawa.com/'};
export const KR_PRICES = [
  {n: 'Kentmere Pan 400', kind: '흑백', iso: 400, slug: 'kentmere-pan-400', pcode: '7478314', cp: '', hist: [['2026-12-04', 8973]]},
  {n: 'Kodak ColorPlus 200', kind: '컬러', iso: 200, slug: null, pcode: '1823636', cp: '', hist: [['2026-12-04', 13780]]},
  {n: 'Kodak UltraMax 400', kind: '컬러', iso: 400, slug: 'kodak-ultramax-400', pcode: '3481932', cp: '', hist: [['2026-12-04', 14450]]},
  {n: 'Kodak Gold 200', kind: '컬러', iso: 200, slug: 'gold-200', pcode: '235672', cp: '', hist: [['2026-12-04', 15480]]},
  {n: 'Fujifilm 200 (C200)', kind: '컬러', iso: 200, slug: null, pcode: '1770315', cp: '', hist: [['2026-12-04', 15520]]},
  {n: 'Kodak Tri-X 400', kind: '흑백', iso: 400, slug: 'kodak-tri-x-400', pcode: '1823847', cp: '', hist: [['2026-12-04', 20470]]},
  {n: 'Kodak ProImage 100', kind: '컬러', iso: 100, slug: null, pcode: '3481636', cp: '', hist: [['2026-12-04', 21580]]},
  {n: 'Kodak Ektar 100', kind: '컬러', iso: 100, slug: 'ektar-100', pcode: '1771231', cp: '', hist: [['2026-12-04', 26700]]},
  {n: 'Kodak Portra 400', kind: '컬러', iso: 400, slug: 'portra-400', pcode: '1771757', cp: '', hist: [['2026-12-04', 29900]]},
  {n: 'CineStill 800T', kind: '컬러(영화용)', iso: 800, slug: 'cinestill-800t', pcode: '15025064', cp: '', hist: [['2026-12-04', 33840]]},
  {n: 'Kodak Ektachrome E100', kind: '슬라이드', iso: 100, slug: 'kodak-ektachrome-e100', pcode: '6531612', cp: '', hist: [['2026-12-04', 41230]]},
];
