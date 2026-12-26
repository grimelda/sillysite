/* effects.js: a shine and a twinkle on each block the first time it scrolls into view, on the clock,
   and glints on the menu. Light on purpose: nothing runs while you scroll; the browser just plays a
   short CSS animation once (see effects.css). Switched off when the visitor asked for reduced motion. */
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

	/* blocks and the clock: a sheen plus one sparkle in a corner */
	var targets = document.querySelectorAll(".panel,.clock");
	targets.forEach(function (el) {
		var right = R() < .5;
		add(el, "shine");
		add(el, "tw", right ? "92%" : "8%", R() < .5 ? "12%" : "88%");
	});

	/* play it once when the block is well into the screen */
	if ("IntersectionObserver" in window) {
		var io = new IntersectionObserver(function (entries) {
			entries.forEach(function (e) {
				if (e.isIntersecting) {
					e.target.style.setProperty("--delay", U(0, .35).toFixed(2) + "s");
					e.target.classList.add("lit");
					io.unobserve(e.target);
				}
			});
		}, { rootMargin: "0px 0px -25% 0px" });
		targets.forEach(function (el) { io.observe(el); });
	}

	/* menu: sheen and sparkle on hover, on load, and now and then on a random link */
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
			if (links.length && !document.hidden) { glint(links[Math.floor(R() * links.length)]); }
			again();
		}, U(4000, 8000));
	})();
})();
