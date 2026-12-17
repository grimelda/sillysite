/* effects.js: scroll shine and twinkle on the blocks and the clock, glints on the menu.
   Switched off completely when the visitor asked their device for reduced motion. */
(function () {
	"use strict";
	if (window.matchMedia("(prefers-reduced-motion:reduce)").matches) { return; }
	var R = Silly.R, U = Silly.U;

	function add(parent, className, left, top) {
		var el = document.createElement("i");
		el.className = className;
		if (left) { el.style.left = left; }
		if (top) { el.style.top = top; }
		parent.appendChild(el);
		return el;
	}

	/* Blocks: a sheen plus one sparkle in a corner. _pt = how far through the screen it twinkles. */
	document.querySelectorAll(".panel").forEach(function (el) {
		var right = R() < .5;
		add(el, "shine");
		add(el, "tw", right ? "92%" : "8%", R() < .5 ? "12%" : "88%");
		el._pt = right ? .766 : .234;
	});

	/* Clock: a sheen and two sparkles. It sits at the end of the page, so it is driven by distance to the bottom. */
	var clock = document.querySelector(".clock");
	if (clock) {
		add(clock, "shine");
		add(clock, "tw", "15%", "16%");
		add(clock, "tw b", "85%", "84%");
		clock._pt = .234;
		clock._pt2 = .766;
	}

	var queued = 0;
	function update() {
		queued = 0;
		var vh = window.innerHeight;
		document.querySelectorAll(".panel,.clock").forEach(function (el) {
			var r = el.getBoundingClientRect();
			if (!r.height) { return; }
			var p;
			if (el._pt2) {
				var toBottom = document.documentElement.scrollHeight - vh - window.scrollY;
				p = Math.max(0, Math.min(1, 1 - toBottom / (r.height + vh * .5)));
			} else {
				p = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height)));
			}
			el.style.setProperty("--sh", (Math.max(0, Math.min(1, (p - .15) / .7)) * 100).toFixed(1));
			el.style.setProperty("--tw", Math.max(0, 1 - Math.abs(p - el._pt) / .07).toFixed(2));
			if (el._pt2) { el.style.setProperty("--tw2", Math.max(0, 1 - Math.abs(p - el._pt2) / .07).toFixed(2)); }
		});
	}
	function request() { if (!queued) { queued = requestAnimationFrame(update); } }
	window.addEventListener("scroll", request, { passive: true });
	window.addEventListener("resize", request);
	window.addEventListener("load", request);

	/* Menu: sheen and sparkle on hover, on load, and now and then on a random link */
	var links = document.querySelectorAll("#nav a");
	function glint(a) { a.classList.remove("glint"); void a.offsetWidth; a.classList.add("glint"); }
	links.forEach(function (a, i) {
		add(a, "shine");
		add(a, "tw", R() < .5 ? "88%" : "12%", R() < .5 ? "22%" : "78%");
		a.addEventListener("mouseenter", function () { glint(a); });
		a.addEventListener("focus", function () { glint(a); });
		setTimeout(function () { glint(a); }, 900 + i * 320);
	});
	(function again() {
		setTimeout(function () {
			if (links.length) { glint(links[Math.floor(R() * links.length)]); }
			again();
		}, U(4000, 8000));
	})();
})();
