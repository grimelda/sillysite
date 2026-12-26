/* inertia.js: everything on the page drifts a little with the scroll and floats back when you stop.
   The drift follows the scroll: scroll faster and things lag further behind, scroll the other way and
   they lag the other way. Each kind of thing has its own weight ("depth"): the logo and the clock barely
   move, cards a bit more, callouts most. Off when the visitor asked their device for reduced motion.

   How it stays light: only things on screen move, the scroll speed is read once per frame, nothing is
   measured, and every moving thing sits on its own GPU layer (will-change in the CSS), so nothing repaints.

   Tuning:
     STRENGTH  pixels of drift per pixel-per-frame of scroll speed (the overall amount)
     MAX       the drift never goes past this many pixels (soft limit)
     SMOOTH    how quickly the scroll speed is followed (smaller = lazier, woozier)
     depth     per kind of thing, below (1 = normal) */
(function () {
	"use strict";
	if (window.matchMedia("(prefers-reduced-motion:reduce)").matches) { return; }
	if (!("IntersectionObserver" in window)) { return; }
	var U = Silly.U;
	var STRENGTH = .55, MAX = 26, SMOOTH = .06;

	var kinds = [ // selector, depth range, sideways sway range
		[".logo", .25, .35, .05],
		["#nav a", .5, .9, .12],
		[".page .panel,.tour .panel", .6, 1.1, .08],
		[".clock", .2, .3, 0],
		[".dots", .4, .5, 0],
		["footer", .3, .35, 0],
		[".pop", 1.3, 1.7, .25]
	];
	function setup(el) {
		if (el._in) { return; }
		for (var i = 0; i < kinds.length; i++) {
			if (el.matches(kinds[i][0])) {
				el._in = { d: 0, depth: U(kinds[i][1], kinds[i][2]), sway: U(-kinds[i][3], kinds[i][3]), lag: U(.75, 1.25) };
				return;
			}
		}
		el._in = { d: 0, depth: 1, sway: 0, lag: 1 };
	}

	var visible = new Set();
	var io = new IntersectionObserver(function (entries) {
		entries.forEach(function (e) {
			if (e.isIntersecting) { visible.add(e.target); }
			else { visible.delete(e.target); e.target.style.translate = ""; e.target._in.d = 0; }
		});
	}, { rootMargin: "150px 0px" });
	function watch(el) { if (!el._in) { setup(el); io.observe(el); } }
	kinds.forEach(function (k) { document.querySelectorAll(k[0]).forEach(watch); });
	new MutationObserver(function (list) {
		list.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.classList && n.classList.contains("pop")) { watch(n); visible.add(n); } }); });
	}).observe(document.querySelector(".wrap") || document.body, { childList: true });

	var lastY = window.scrollY, speed = 0, running = false;
	function frame() {
		var y = window.scrollY;
		var dy = y - lastY;
		lastY = y;
		speed += (dy - speed) * SMOOTH * 2.5;          // the scroll speed, smoothed
		var moving = Math.abs(speed) > .02 || dy !== 0;
		visible.forEach(function (el) {
			if (!el.isConnected) { visible.delete(el); return; }
			var s = el._in;
			var target = speed * STRENGTH * s.depth;      // faster scroll = further behind
			s.d += (target - s.d) * SMOOTH * s.lag;       // follow lazily, no overshoot
			if (Math.abs(s.d) < .05 && !moving) { if (s.d) { s.d = 0; el.style.translate = ""; } return; }
			moving = true;
			var d = MAX * Math.tanh(s.d / MAX);
			el.style.translate = (d * s.sway).toFixed(2) + "px " + d.toFixed(2) + "px";
		});
		if (moving) { requestAnimationFrame(frame); } else { running = false; speed = 0; }
	}
	window.addEventListener("scroll", function () {
		if (!running) { running = true; lastY = lastY || window.scrollY; requestAnimationFrame(frame); }
	}, { passive: true });
})();
