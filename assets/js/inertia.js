/* inertia.js: blocks drift behind when you scroll and float slowly back, each with its own weight,
   swaying a little sideways. Callouts are lighter and floatier. Off when the visitor asked for reduced motion.

   How it stays light: only blocks on screen are moved, positions are read once per frame before anything
   is written, and every block sits on its own GPU layer (will-change in components.css), so moving it
   never repaints it.

   Tuning per block (random within these ranges):
     drag   how much of the scroll a block is left behind by (0 to 1)
     decay  how long that pull lasts (closer to 1 = longer)
     spring how fast the block follows (smaller = slower, woozier)
     damp   how smoothly it settles (smaller = less overshoot)
     sway   sideways drift as a share of the up/down drift */
(function () {
	"use strict";
	if (window.matchMedia("(prefers-reduced-motion:reduce)").matches) { return; }
	var U = Silly.U;
	var MAX = 60; // soft limit in pixels

	function setup(el) {
		if (!el._in) {
			el._in = el.classList.contains("pop")
				? { T: 0, d: 0, v: 0, drag: U(.3, .45), decay: U(.955, .97), spring: U(.008, .014), damp: U(.88, .9), sway: U(-.5, .5) }
				: { T: 0, d: 0, v: 0, drag: U(.1, .22), decay: U(.93, .96), spring: U(.018, .034), damp: U(.83, .87), sway: U(-.18, .18) };
		}
		return el._in;
	}

	/* keep a list of the elements that are on (or near) the screen */
	var visible = new Set();
	var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
		entries.forEach(function (e) {
			if (e.isIntersecting) { visible.add(e.target); }
			else { visible.delete(e.target); e.target.style.translate = ""; if (e.target._in) { e.target._in.T = e.target._in.d = e.target._in.v = 0; } }
		});
	}, { rootMargin: "200px 0px" }) : null;
	if (!io) { return; }
	function watch(el) { if (!el._watched) { el._watched = true; setup(el); io.observe(el); } }
	document.querySelectorAll(".page .panel:not(.hero),.tour .panel").forEach(watch);
	/* callouts come and go: watch new ones as they appear */
	new MutationObserver(function (list) {
		list.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.classList && n.classList.contains("pop")) { watch(n); visible.add(n); } }); });
	}).observe(document.querySelector(".wrap") || document.body, { childList: true });

	var lastY = window.scrollY, running = false;
	function frame() {
		var y = window.scrollY, dy = y - lastY;
		lastY = y;
		var moving = false;
		visible.forEach(function (el) {
			if (!el.isConnected) { visible.delete(el); return; }
			var s = el._in;
			s.T = (s.T + dy * s.drag) * s.decay;
			s.v = (s.v + (s.T - s.d) * s.spring) * s.damp;
			s.d += s.v;
			if (Math.abs(s.d) < .05 && Math.abs(s.v) < .05 && Math.abs(s.T) < .05) {
				if (s.d !== 0) { s.T = s.d = s.v = 0; el.style.translate = ""; }
				return;
			}
			moving = true;
			var d = MAX * Math.tanh(s.d / MAX); // soft limit: eases out instead of hitting a wall
			el.style.translate = (d * s.sway).toFixed(1) + "px " + d.toFixed(1) + "px";
		});
		if (moving || dy) { requestAnimationFrame(frame); } else { running = false; }
	}
	window.addEventListener("scroll", function () {
		if (!running) { running = true; requestAnimationFrame(frame); }
	}, { passive: true });
})();
