import { n as e } from "./strings.C1POu10y.js";
var t = `table`, n = 0;
function r(e) {
	if (!(e instanceof HTMLTableElement) || e.closest(`[data-sk-table="off"], astro-island, .sk-table--stack`) || `skTableReady` in e.dataset) return !1;
	let t = e.rows[0];
	return t !== void 0 && t.cells.length >= 2;
}
function i(e) {
	let t = e;
	for (let e = 0; t && e < 4; e += 1) {
		let e = t.previousElementSibling;
		for (; e;) {
			if (/^H[1-6]$/.test(e.tagName)) return e.textContent?.trim() || null;
			e = e.previousElementSibling;
		}
		t = t.parentElement;
	}
	return null;
}
function a(e) {
	return Array.from(e.rows).map((e) => Array.from(e.cells));
}
function o(e) {
	let t = e.tHead?.rows[0];
	if (!t) return;
	let n = Array.from(t.cells).map((e) => e.textContent?.trim() ?? ``);
	e.setAttribute(`role`, `table`);
	for (let t of [
		e.tHead,
		...Array.from(e.tBodies),
		e.tFoot
	]) if (t) {
		t.setAttribute(`role`, `rowgroup`);
		for (let r of Array.from(t.rows)) r.setAttribute(`role`, `row`), Array.from(r.cells).forEach((r, i) => {
			let a = r.tagName === `TH`;
			r.setAttribute(`role`, t === e.tHead ? `columnheader` : a ? `rowheader` : `cell`), t !== e.tHead && !(a && i === 0) && n[i] && r.setAttribute(`data-label`, n[i]);
		});
	}
}
function s(e) {
	let t = e.tHead?.rows[0];
	if (!t) return [];
	let n = Array.from(t.cells).filter((e) => e.dataset.skPriority === `low`), r = n.map((e) => e.cellIndex);
	for (let t of a(e)) for (let e of r) t[e]?.setAttribute(`data-sk-priority`, `low`);
	return n;
}
function c(e, t, n, r, i) {
	let o = e.rows[0]?.cells.length ?? 0, s = n.createElement(`div`);
	s.className = `sk-table-scroll__tools`;
	let c = n.createElement(`fieldset`);
	c.className = `sk-table-scroll__panel`, c.id = `sk-table-columns-${r}`, c.hidden = !0;
	let l = n.createElement(`legend`);
	l.textContent = i.columns, c.append(l);
	let u = n.createElement(`button`);
	u.type = `button`, u.className = `sk-button sk-button--outline sk-button--sm`, u.setAttribute(`aria-controls`, c.id), u.setAttribute(`aria-expanded`, `false`);
	let d = () => {
		let e = t.filter((e) => !e.hasAttribute(`data-sk-shown`)).length;
		u.textContent = `${i.columns} · ${i.count(o - e, o)}`;
	};
	u.addEventListener(`click`, () => {
		c.hidden = !c.hidden, u.setAttribute(`aria-expanded`, String(!c.hidden));
	});
	for (let r of t) {
		let t = n.createElement(`label`), i = n.createElement(`input`);
		i.type = `checkbox`, i.addEventListener(`change`, () => {
			for (let t of a(e)) t[r.cellIndex]?.toggleAttribute(`data-sk-shown`, i.checked);
			d();
		}), t.append(i, n.createTextNode(r.textContent?.trim() ?? ``)), c.append(t);
	}
	return d(), s.append(u, c), s;
}
function l(e, t) {
	let n = e.parentElement;
	if (n && n.matches(`.sk-table-wrap, .table-scroll, [data-scroll], .sk-table-scroll__box`) && n.children.length === 1) return n;
	let r = t.createElement(`div`);
	return r.className = `sk-table-scroll__box`, e.replaceWith(r), r.append(e), r;
}
function u(t, r = window, a = {}) {
	let u = r.document, d = e(function(e) {
		return e.documentElement.lang.toLowerCase().startsWith(`pl`) ? `pl` : `en`;
	}(u), a);
	t.dataset.skTableReady = ``, n += 1;
	let f = l(t, u), p = u.createElement(`div`);
	p.className = `sk-table-scroll`, f.replaceWith(p), p.append(f), f.classList.add(`sk-table-scroll__box`);
	let m = u.createElement(`p`);
	m.className = `sk-table-scroll__hint`, m.id = `sk-table-hint-${n}`, m.textContent = d.tableHint, m.hidden = !0, p.before(m);
	let h = function(e) {
		let t = e.dataset.skTable;
		return t === `cards` || t === `priority` ? t : `scroll`;
	}(t);
	if (h !== `scroll` && (t.dataset.skPhone = h), h === `cards` && o(t), h === `priority`) {
		let e = s(t);
		e.length > 0 && p.before(c(t, e, u, n, {
			columns: d.tableColumns,
			count: (e, t) => d.tableColumnsCount.replace(`{shown}`, String(e)).replace(`{total}`, String(t))
		}));
	}
	(function(e) {
		let t = Array.from(e.tBodies).flatMap((e) => Array.from(e.rows));
		return t.length > 0 && t.every((e) => e.cells[0]?.tagName === `TH`);
	})(t) && h !== `cards` && (t.dataset.skTableSticky = ``);
	let g = f.getAttribute(`aria-label`) ?? f.getAttribute(`aria-labelledby`), _ = t.caption;
	_ && !_.id && (_.id = `sk-table-caption-${n}`);
	let v = i(p), y = !1, b = 0, x = () => {
		b = 0;
		let e = getComputedStyle(f).direction === `rtl`, t = f.scrollWidth - f.clientWidth, n = Math.abs(f.scrollLeft), r = t > 1, i = r || f.scrollHeight > f.clientHeight + 1;
		p.toggleAttribute(`data-sk-table-overflow`, r);
		let a = r && n > 1, o = r && n < t - 1;
		p.toggleAttribute(`data-sk-table-start`, e ? o : a), p.toggleAttribute(`data-sk-table-end`, e ? a : o), m.hidden = !r, m.style.visibility = y ? `hidden` : ``, i ? (f.tabIndex = 0, f.hasAttribute(`role`) || f.setAttribute(`role`, `region`), g || (_ ? f.setAttribute(`aria-labelledby`, _.id) : f.setAttribute(`aria-label`, v ?? d.tableLabel)), r ? f.setAttribute(`aria-describedby`, m.id) : f.removeAttribute(`aria-describedby`)) : (f.removeAttribute(`tabindex`), f.removeAttribute(`aria-describedby`), g || (f.removeAttribute(`role`), f.removeAttribute(`aria-label`), f.removeAttribute(`aria-labelledby`)));
	}, S = () => {
		b === 0 && (b = r.requestAnimationFrame(x));
	};
	if (f.addEventListener(`scroll`, () => {
		y = !0, S();
	}, { passive: !0 }), typeof ResizeObserver == `function`) {
		let e = new ResizeObserver(S);
		e.observe(f), e.observe(t);
	}
	r.addEventListener(`resize`, S, { passive: !0 }), x();
}
(function(e = window, n = {}) {
	for (let i of e.document.querySelectorAll(t)) r(i) && u(i, e, n);
})(window);
