// 서비스 이름과 표시. 이름은 여기 한 곳만 바꾸면 화면, 앱, 설치 파일, 홈페이지에 모두 반영된다.
export const NAME = '송무JANG';
export const MARK = '<path d="M3 7.2C3 6 4 5 5.2 5h4.1c.6 0 1.2.3 1.6.7L12.3 7H18.8C20 7 21 8 21 9.2v7.6c0 1.2-1 2.2-2.2 2.2H5.2C4 19 3 18 3 16.8z" fill="currentColor"/><path d="m8.6 13 2.4 2.4 4.6-4.7" fill="none" stroke="var(--mark-check,#fff)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>';
export const logo = () => `<svg class="mark" viewBox="0 0 24 24" aria-hidden="true">${MARK}</svg>${NAME}`;
