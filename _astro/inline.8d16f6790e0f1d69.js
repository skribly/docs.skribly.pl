customElements.define("sl-openapi-snippets", class StarlightOpenAPISnippets extends HTMLElement {
	connectedCallback() {
		const openAPISnippets = this.parentElement;
		if (typeof localStorage === "undefined" || !(openAPISnippets instanceof HTMLDivElement)) return;
		const id = localStorage.getItem("starlight-openapi-snippet-id");
		if (!id) return;
		const snippets = [...openAPISnippets.querySelectorAll(".sl-openapi-snippet")];
		const snippetToRestore = snippets.find((snippet) => snippet instanceof HTMLElement && snippet.dataset["openapiSnippetId"] === id);
		if (!snippetToRestore) return;
		const picker = document.querySelector("sl-openapi-snippet-picker select");
		if (picker) picker.value = id;
		for (const snippet of snippets) snippet.setAttribute("hidden", "true");
		snippetToRestore?.removeAttribute("hidden");
	}
});
