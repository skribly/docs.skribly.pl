var e = document.querySelector(`[data-report-page]`), t = e?.getAttribute(`href`) ?? ``, n = () => {
	let e = getSelection();
	return !e || e.isCollapsed || !document.querySelector(`main`)?.contains(e.getRangeAt(0).commonAncestorContainer) ? `` : Array.from(e.toString().split(/\s+/).join(` `).trim()).slice(0, 400).join(``);
}, r = () => {
	let r = n();
	e?.setAttribute(`href`, r ? t + encodeURIComponent(`

${e.dataset.marked}
${r}`) : t);
};
e?.addEventListener(`pointerdown`, r), e?.addEventListener(`keydown`, r);
