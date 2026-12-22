import { logo } from './brand.js';
const $$ = s => document.querySelectorAll(s), won = n => n.toLocaleString('ko-KR') + '원'; document.querySelector('.logo').innerHTML = logo();
const i = await (await fetch('./info.json')).json(), { month: m, year: y } = i.plans;
$$('[data-month]').forEach(e => { e.textContent = '월 ' + won(m.price); });
document.querySelector('#plans').innerHTML = `<div><h3>${m.name}</h3><b>${won(m.price)}</b><p>${m.days}일 이용</p></div><div class="best"><h3>${y.name}</h3><b>${won(y.price)}</b><p>${y.days}일 이용, 한 달씩 낼 때보다 ${won(m.price * 12 - y.price)} 적습니다</p></div>`;
// 보고 있는 컴퓨터에 맞는 파일을 먼저 보여준다. 휴대폰에서는 둘 다 알려준다.
const OS = { win: '윈도우용', mac: '맥용' }, mine = /Macintosh/.test(navigator.userAgent) && i.mac ? 'mac' : i.win ? 'win' : 'mac', other = mine === 'mac' ? 'win' : 'mac';
$$('[data-get]').forEach(e => { e.textContent = OS[mine] + ' 내려받기'; e.href = i[mine].url; });
$$('[data-other]').forEach(e => { if (i[other]) { e.textContent = OS[other] + ' 내려받기'; e.href = i[other].url; } else e.remove(); });
