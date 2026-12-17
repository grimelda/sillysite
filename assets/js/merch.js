/* merch.js: clicking a design button shows that design on every product mock-up. */
(function () {
	"use strict";
	var root = document.querySelector(".merch");
	if (!root) { return; }
	var buttons = root.querySelectorAll(".dz");
	buttons.forEach(function (button) {
		button.addEventListener("click", function () {
			root.setAttribute("data-look", button.getAttribute("data-look"));
			root.style.setProperty("--art-text", JSON.stringify(button.getAttribute("data-text")));
			buttons.forEach(function (other) { other.setAttribute("aria-pressed", other === button ? "true" : "false"); });
		});
	});
})();
