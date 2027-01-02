var e = document.querySelector(`[data-copy-page]`), t = e?.parentElement?.querySelector(`[role="status"]`);
async function n(e, t) {
	let n = await fetch(e);
	if (!n.ok) throw Error(`${e} answered ${n.status}`);
	return `${(await n.text()).trimEnd()}

${t}
`;
}
async function r(e) {
	if (typeof ClipboardItem > `u`) return navigator.clipboard.writeText(await e);
	let t = e.then((e) => new Blob([e], { type: `text/plain` }));
	return navigator.clipboard.write([new ClipboardItem({ "text/plain": t })]);
}
e && t && navigator.clipboard && (e.hidden = !1, e.addEventListener(`click`, async () => {
	t.textContent = ``;
	try {
		await r(n(e.dataset.copyPage ?? ``, e.dataset.source ?? ``)), t.textContent = t.dataset.done ?? ``;
	} catch {
		t.textContent = t.dataset.failed ?? ``;
	}
}));
