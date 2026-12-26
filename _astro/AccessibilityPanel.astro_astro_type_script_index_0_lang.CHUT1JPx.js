import { a as e, i as t, n, r, t as i } from "./cookie.DSBgVDus.js";
import { t as a } from "./motion.BJZ2ChkW.js";
var o = `sk-a11y`, s = [
	100,
	110,
	120,
	130,
	140
], c = [
	`grayscale`,
	`contrast`,
	`invert`,
	`light`
], l = [
	`links`,
	`font`,
	`motion`,
	`focus`
], u = new Set([...c, ...l]);
function d() {
	return {
		size: 100,
		on: []
	};
}
function f(e) {
	return s.includes(e);
}
function p(e) {
	return typeof e == `string` && u.has(e);
}
function m(e) {
	if (!e) return null;
	try {
		let t = JSON.parse(e);
		if (!t || typeof t != `object`) return null;
		let { size: n, on: r } = t, i = Array.isArray(r) ? r.filter(p) : [], a = i.filter((e) => c.includes(e));
		return {
			size: f(n) ? n : 100,
			on: [...new Set(i.filter((e) => !a.slice(1).includes(e)))]
		};
	} catch {
		return null;
	}
}
function h(e, t) {
	if (e.on.includes(t)) return {
		...e,
		on: e.on.filter((e) => e !== t)
	};
	let n = c.includes(t) ? e.on.filter((e) => !c.includes(e)) : e.on;
	return {
		...e,
		on: [...n, t]
	};
}
function g(e, t) {
	let n = s[s.indexOf(e.size) + t];
	return n ? {
		...e,
		size: n
	} : e;
}
function _(e) {
	let t = e.on.map((e) => `sk-a11y-${e}`);
	return e.size !== 100 && t.push(`sk-a11y-size-${e.size}`), e.on.includes(`motion`) && t.push(`a11y-reduce-motion`), e.on.includes(`focus`) && t.push(`a11y-strong-focus`), t;
}
function v(e, t) {
	e.className = [...[...e.classList].filter((e) => !e.startsWith(`sk-a11y-`) && e !== `a11y-reduce-motion` && e !== `a11y-strong-focus`), ..._(t)].join(` `);
}
function y(n, r = document, a = i(r.defaultView ?? void 0)) {
	let s = function(e) {
		return JSON.stringify({
			size: e.size,
			on: e.on
		});
	}(n);
	t(r, o, s), e(a, o, s);
}
var b = `sk-corner`;
function x(e) {
	try {
		e?.setItem(b, `hidden`);
	} catch {}
}
var S = `sk-motion`;
function C(e, t) {
	t ? e.dataset.skMotion = `paused` : delete e.dataset.skMotion;
}
var w = document.querySelector(`[data-sk-a11y-panel]`);
w && function(e, t = document) {
	if (`skReady` in e.dataset) return;
	e.dataset.skReady = ``;
	let o = t.documentElement, c = i(t.defaultView ?? void 0), l = function(e, t) {
		return m(n(e, `sk-a11y`)) ?? m(r(t, `sk-a11y`)) ?? d();
	}(t.cookie, c), u = null, f = () => [...t.querySelectorAll(`[data-sk-a11y-open][aria-controls="${e.id}"]`)], _ = e.querySelector(`[data-sk-a11y-title]`), b = e.querySelector(`[data-sk-a11y-size]`), x = e.querySelector(`[data-sk-a11y-step="-1"]`), S = e.querySelector(`[data-sk-a11y-step="1"]`), C = [...e.querySelectorAll(`[data-sk-a11y-option]`)], w = () => {
		b && (b.textContent = `${l.size}%`), x && (x.disabled = l.size === s[0]), S && (S.disabled = l.size === s[s.length - 1]);
		for (let e of C) {
			let t = e.dataset.skA11yOption;
			e.setAttribute(`aria-pressed`, String(p(t) && l.on.includes(t)));
		}
	}, T = (e) => {
		let n = l.on.includes(`motion`);
		l = e, v(o, l), y(l, t, c), w(), n !== l.on.includes(`motion`) && t.defaultView?.dispatchEvent(new CustomEvent(a));
	}, E = (t, n) => {
		e.hidden = !t;
		for (let e of f()) e.setAttribute(`aria-expanded`, String(t));
		t ? _?.focus() : n && u?.focus();
	};
	for (let t of f()) t.addEventListener(`click`, (n) => {
		n.stopPropagation(), u = t, E(e.hidden !== !1, !1);
	});
	e.querySelector(`[data-sk-a11y-close]`)?.addEventListener(`click`, () => E(!1, !0)), x?.addEventListener(`click`, () => T(g(l, -1))), S?.addEventListener(`click`, () => T(g(l, 1)));
	for (let e of C) e.addEventListener(`click`, () => {
		let t = e.dataset.skA11yOption;
		p(t) && T(h(l, t));
	});
	e.querySelector(`[data-sk-a11y-reset]`)?.addEventListener(`click`, () => T(d())), t.addEventListener(`keydown`, (t) => {
		t.key === `Escape` && !e.hidden && E(!1, !0);
	}), t.addEventListener(`click`, (t) => {
		!e.hidden && t.target instanceof Node && !e.contains(t.target) && E(!1, !1);
	}), v(o, l), w();
}(w), function(a = document) {
	let o = a.documentElement, s = i(a.defaultView ?? void 0);
	(function(e, t) {
		return (n(e, `sk-motion`) ?? r(t, `sk-motion`)) === `paused`;
	})(a.cookie, s) && C(o, !0);
	for (let n of a.querySelectorAll(`[data-sk-motion-toggle]:not([data-sk-ready])`)) n.dataset.skReady = ``, n.addEventListener(`click`, () => {
		let n = o.dataset.skMotion !== `paused`;
		C(o, n), t(a, S, n ? `paused` : `playing`), e(s, S, n ? `paused` : `playing`);
	});
}(), function(e = document) {
	let t = e.documentElement, n = function(e) {
		try {
			return e?.sessionStorage ?? null;
		} catch {
			return null;
		}
	}(e.defaultView);
	(function(e) {
		try {
			return e?.getItem(`sk-corner`) ?? null;
		} catch {
			return null;
		}
	})(n) === `hidden` && (t.dataset.skCorner = `hidden`);
	for (let t of e.querySelectorAll(`.sk-corner-link:not([data-sk-tip-ready])`)) {
		t.dataset.skTipReady = ``;
		let n = t.querySelector(`.sk-corner-link__link`);
		if (!n) continue;
		let r = () => {
			!n.matches(`:hover`) && e.activeElement !== n && delete t.dataset.skTip;
		};
		n.addEventListener(`keydown`, (e) => {
			e.key === `Escape` && (t.dataset.skTip = `off`);
		}), e.addEventListener(`keydown`, (e) => {
			e.key === `Escape` && n.matches(`:hover`) && (t.dataset.skTip = `off`);
		}), n.addEventListener(`pointerleave`, r), n.addEventListener(`focusout`, () => queueMicrotask(r));
	}
	for (let r of e.querySelectorAll(`[data-sk-corner-close]:not([data-sk-ready])`)) r.dataset.skReady = ``, r.addEventListener(`click`, () => {
		t.dataset.skCorner = `hidden`, x(n), e.querySelector(`main`)?.focus();
	});
}();
