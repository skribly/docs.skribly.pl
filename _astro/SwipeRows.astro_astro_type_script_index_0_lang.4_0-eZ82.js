import { r as e } from "./motion.BJZ2ChkW.js";
import { n as t } from "./strings.C1POu10y.js";
var n = `.sk-grid, .sk-features, .card-grid, [data-sk-swipe]`, r = `(max-width: 47.99rem)`, i = `http://www.w3.org/2000/svg`;
function a(e) {
	let t = e.createElementNS(i, `svg`);
	for (let [e, n] of Object.entries({
		"aria-hidden": `true`,
		class: `sk-icon`,
		"data-icon": `chevron.right`,
		focusable: `false`,
		viewBox: `0 0 24 24`,
		width: `20`,
		height: `20`,
		fill: `none`,
		stroke: `currentColor`,
		"stroke-width": `1.75`,
		"stroke-linecap": `round`,
		"stroke-linejoin": `round`
	})) t.setAttribute(e, n);
	let n = e.createElementNS(i, `path`);
	return n.setAttribute(`d`, `m9 18 6-6-6-6`), t.append(n), t;
}
var o = 0;
function s(e) {
	return !(e instanceof HTMLElement) || e.closest(`[data-sk-swipe="off"]`) || e.closest(`astro-island`) || `skSwipeReady` in e.dataset || [...e.children].filter((e) => e instanceof HTMLElement).length < 2 ? !1 : e.matches(`.sk-features, .card-grid, [data-sk-swipe]`) ? !0 : e.querySelector(`:scope > .sk-card, :scope > .sk-feature, :scope > * > .sk-card, :scope > * > .sk-feature`) !== null;
}
function c(e) {
	let t = e;
	for (let e = 0; t && e < 4; e += 1) {
		let e = t.previousElementSibling;
		for (; e;) {
			if (/^H[1-6]$/.test(e.tagName)) return e.textContent?.trim() || null;
			let t = e.querySelector(`h1, h2, h3, h4, h5, h6`);
			if (t) return t.textContent?.trim() || null;
			e = e.previousElementSibling;
		}
		t = t.parentElement;
	}
	return null;
}
function l(e, t, n, r) {
	let i = e.createElement(`button`);
	return i.type = `button`, i.className = `sk-icon-button sk-swipe-bar__${n}`, i.setAttribute(`aria-label`, t), i.setAttribute(`aria-controls`, r), i.append(a(e)), i;
}
function u(e, t) {
	if (t.length === 0) return 0;
	let n = getComputedStyle(e).direction === `rtl`, r = e.getBoundingClientRect(), i = e.scrollWidth - e.clientWidth;
	if (i > 0 && Math.abs(e.scrollLeft) >= i - 4) return t.length - 1;
	let a = 0, o = 1 / 0;
	return t.forEach((e, t) => {
		let i = e.getBoundingClientRect(), s = Math.abs(n ? r.right - i.right : i.left - r.left);
		s < o && (o = s, a = t);
	}), a;
}
function d(n, i = window, a = {}) {
	let s = i.document, d = t(function(e) {
		return e.documentElement.lang.toLowerCase().startsWith(`pl`) ? `pl` : `en`;
	}(s), a), f = [...n.children].filter((e) => e instanceof HTMLElement);
	n.dataset.skSwipeReady = ``, o += 1, n.id ||= `sk-swipe-${o}`, !n.hasAttribute(`aria-label`) && !n.hasAttribute(`aria-labelledby`) && n.setAttribute(`aria-label`, c(n) ?? d.swipeRow);
	let p = s.createElement(`div`);
	p.className = `sk-swipe-bar`, p.dataset.skSwipeBar = ``;
	let m = l(s, d.swipePrevious, `previous`, n.id), h = l(s, d.swipeNext, `next`, n.id), g = s.createElement(`span`);
	g.className = `sk-swipe-bar__position`, g.setAttribute(`aria-hidden`, `true`);
	let _ = s.createElement(`p`);
	_.className = `sk-swipe-bar__hint`, _.textContent = d.swipeHint, p.append(m, g, h, _), n.after(p);
	let v = i.matchMedia?.(r), y = 0, b = () => {
		y = 0;
		let e = u(n, f), t = n.scrollWidth - n.clientWidth, r = Math.abs(n.scrollLeft);
		m.disabled = r <= 4, h.disabled = t <= 4 || r >= t - 4, g.textContent = `${e + 1} / ${f.length}`;
	}, x = (t) => {
		f[Math.max(0, Math.min(f.length - 1, t))]?.scrollIntoView({
			behavior: e(i) ? `smooth` : `instant`,
			block: `nearest`,
			inline: `start`
		});
	}, S = () => {
		v?.matches ?? !1 ? (n.tabIndex = 0, /^(UL|OL)$/.test(n.tagName) || n.setAttribute(`role`, `region`)) : (n.removeAttribute(`tabindex`), n.getAttribute(`role`) === `region` && n.removeAttribute(`role`)), b();
	};
	n.addEventListener(`scroll`, () => {
		p.dataset.skSwipeMoved = ``, y === 0 && (y = i.requestAnimationFrame(b));
	}, { passive: !0 }), m.addEventListener(`click`, () => x(u(n, f) - 1)), h.addEventListener(`click`, () => x(u(n, f) + 1)), n.addEventListener(`keydown`, (e) => {
		if (!(v?.matches ?? !1) || e.target !== n) return;
		let t = getComputedStyle(n).direction === `rtl`, r = e.key === `ArrowRight` ? 1 : e.key === `ArrowLeft` ? -1 : 0;
		if (r !== 0) x(u(n, f) + (t ? -r : r));
		else if (e.key === `Home`) x(0);
		else if (e.key === `End`) x(f.length - 1);
		else return;
		e.preventDefault();
	}), v?.addEventListener?.(`change`, S), typeof ResizeObserver == `function` && new ResizeObserver(b).observe(n), S();
}
(function(e = window, t = {}) {
	for (let r of e.document.querySelectorAll(n)) s(r) && d(r, e, t);
})(window);
