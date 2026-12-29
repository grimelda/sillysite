/* inertia.js: everything on the page drifts a little with the scroll and floats back when you stop.
   The drift follows the scroll: scroll faster and things lag further behind, scroll the other way and
   they lag the other way. Each kind of thing has its own weight ("depth"): the logo and the clock barely
   move, cards a bit more, callouts most. Off when the visitor asked their device for reduced motion.

   How it stays light: only things on screen move, the scroll speed is read once per frame, nothing is
   measured, and every moving thing sits on its own GPU layer (will-change in the CSS), so nothing repaints.

   How it moves: each thing hangs on a soft spring. Scrolling pushes it (it lags behind the page), and the
   spring pulls it back. The spring is well damped, so it settles with at most one small, soft overshoot and
   never wobbles. Time is measured per frame, so uneven frames don't make it jittery.

   Tuning (all here):
     STRENGTH  how far things get pushed by the scroll (bigger = more movement)
     SPEED     how quickly the spring answers, in swings per second (bigger = snappier)
     DAMPING   1 = no overshoot at all, 0.8 = one tiny soft overshoot, lower = wobblier
     MAX       the drift never goes past this many pixels (soft limit)
     depth     per kind of thing, below (1 = normal) */
(function () {
	"use strict";
	if (window.matchMedia("(prefers-reduced-motion:reduce)").matches) { return; }
	if (!("IntersectionObserver" in window)) { return; }
	var U = Silly.U;
	var STRENGTH = .22, SPEED = 2.4, DAMPING = .82, MAX = 44;
	var W = 2 * Math.PI * SPEED;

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
				el._in = { d: 0, v: 0, depth: U(kinds[i][1], kinds[i][2]), sway: U(-kinds[i][3], kinds[i][3]), w: W * U(.85, 1.15) };
				return;
			}
		}
		el._in = { d: 0, v: 0, depth: 1, sway: 0, w: W };
	}

	var visible = new Set();
	var io = new IntersectionObserver(function (entries) {
		entries.forEach(function (e) {
			if (e.isIntersecting) { visible.add(e.target); }
			else { visible.delete(e.target); e.target.style.translate = ""; e.target._in.d = 0; e.target._in.v = 0; }
		});
	}, { rootMargin: "150px 0px" });
	function watch(el) { if (!el._in) { setup(el); io.observe(el); } }
	kinds.forEach(function (k) { document.querySelectorAll(k[0]).forEach(watch); });
	new MutationObserver(function (list) {
		list.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.classList && n.classList.contains("pop")) { watch(n); visible.add(n); } }); });
	}).observe(document.querySelector(".wrap") || document.body, { childList: true });

	var lastY = window.scrollY, lastT = 0, running = false;
	function frame(t) {
		var dt = lastT ? Math.min((t - lastT) / 1000, 1 / 30) : 1 / 60; // seconds, capped after a hiccup
		lastT = t;
		var y = window.scrollY, dy = y - lastY;
		lastY = y;
		var moving = dy !== 0;
		visible.forEach(function (el) {
			if (!el.isConnected) { visible.delete(el); return; }
			if (el._free) { return; }                    // picked up by the visitor: it stays where they put it
			if (el._host) { el.style.translate = el._host.style.translate; return; } // a callout moves with its block
			var s = el._in, w = s.w;
			s.d += dy * STRENGTH * s.depth;               // the scroll pushes it: it lags behind the page
			s.v += (-w * w * s.d - 2 * DAMPING * w * s.v) * dt; // the spring pulls it back, damped
			s.d += s.v * dt;
			if (Math.abs(s.d) < .05 && Math.abs(s.v) < .5 && !dy) { if (s.d || s.v) { s.d = s.v = 0; el.style.translate = ""; } return; }
			moving = true;
			var d = MAX * Math.tanh(s.d / MAX);
			el.style.translate = (d * s.sway).toFixed(2) + "px " + d.toFixed(2) + "px";
		});
		if (moving) { requestAnimationFrame(frame); } else { running = false; lastT = 0; }
	}
	window.addEventListener("scroll", function () {
		if (!running) { running = true; lastY = lastY || window.scrollY; requestAnimationFrame(frame); }
	}, { passive: true });
})();
