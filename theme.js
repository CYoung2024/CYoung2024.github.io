"use strict";

(function () {
	var STORAGE_KEY = "charles-young:theme";
	var ORDER = ["system", "light", "dark"];
	var root = document.documentElement;
	var media = window.matchMedia("(prefers-color-scheme: dark)");

	function normalize(mode) {
		return mode === "light" || mode === "dark" ? mode : "system";
	}

	function resolve(mode) {
		return mode === "system" ? (media.matches ? "dark" : "light") : mode;
	}

	function next(mode) {
		return ORDER[(ORDER.indexOf(mode) + 1) % ORDER.length];
	}

	function buttonLabel(mode) {
		var shown = mode === "system" ? "system (" + resolve(mode) + ")" : mode;
		return "Theme preference: " + shown + ". Switch to " + next(mode) + " theme.";
	}

	function updateButtons() {
		var mode = normalize(root.dataset.themeMode);
		var label = buttonLabel(mode);
		for (var button of document.querySelectorAll("[data-theme-cycle]")) {
			button.setAttribute("aria-label", label);
			button.setAttribute("title", label);
		}
	}

	function apply(mode) {
		var scheme = resolve(mode);
		root.dataset.themeMode = mode;
		root.dataset.colorScheme = scheme;
		root.style.colorScheme = scheme;
		updateButtons();
	}

	function readStored() {
		try {
			return normalize(localStorage.getItem(STORAGE_KEY));
		} catch (e) {
			return "system";
		}
	}

	apply(readStored());

	document.addEventListener("click", function (event) {
		if (!event.target || !event.target.closest || !event.target.closest("[data-theme-cycle]")) return;
		var mode = next(normalize(root.dataset.themeMode));
		try {
			if (mode === "system") {
				localStorage.removeItem(STORAGE_KEY);
			} else {
				localStorage.setItem(STORAGE_KEY, mode);
			}
		} catch (e) { }
		apply(mode);
	});

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", updateButtons, { once: true });
	}

	media.addEventListener("change", function () {
		if (normalize(root.dataset.themeMode) === "system") {
			apply("system");
		}
	});

	window.addEventListener("storage", function (event) {
		if (event.storageArea !== localStorage) return;
		if (event.key === STORAGE_KEY || event.key === null) {
			apply(readStored());
		}
	});
})();
