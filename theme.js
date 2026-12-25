(function () {
	var STORAGE_KEY = "theme";
	var ORDER = ["system", "dark", "light"];
	var LABELS = {
		system: "device",
		dark: "dark",
		light: "light"
	};
	var root = document.documentElement;
	var current = "system";

	try {
		var saved = localStorage.getItem(STORAGE_KEY);
		if (ORDER.indexOf(saved) !== -1) {
			current = saved;
		}
	} catch (e) { }

	// Set the theme before the page paints to avoid a flash of the wrong theme.
	root.setAttribute("data-theme", current);

	function nextTheme(mode) {
		return ORDER[(ORDER.indexOf(mode) + 1) % ORDER.length];
	}

	function buttonLabel(mode) {
		return "Color theme: " + LABELS[mode] + " (click for " + LABELS[nextTheme(mode)] + ")";
	}

	function updateButton() {
		var button = document.querySelector(".theme-toggle");
		if (!button) return;
		button.setAttribute("aria-label", buttonLabel(current));
		button.setAttribute("title", buttonLabel(current));
	}

	function setTheme(mode) {
		current = mode;
		root.setAttribute("data-theme", mode);
		try {
			localStorage.setItem(STORAGE_KEY, mode);
		} catch (e) { }
		updateButton();
	}

	function init() {
		updateButton();
		var button = document.querySelector(".theme-toggle");
		if (!button) return;
		button.addEventListener("click", function () {
			setTheme(nextTheme(current));
		});
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", init);
	} else {
		init();
	}
})();
