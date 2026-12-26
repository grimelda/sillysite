/* inertia.js: blocks lag behind a little when you scroll and then spring back, each with its own weight.
   Callouts are lighter and floatier. Switched off when the visitor asked their device for reduced motion.
   Tuning: "drag" is how far a block is left behind (0 to 1), "spring" how hard it pulls back,
   "damp" how quickly the wobble dies out (closer to 1 wobbles longer). */
(function () {
	"use strict";
	if (window.matchMedia("(prefers-reduced-motion:reduce)").matches) { return; }
	var U = Silly.U;
	var MAX = 70; // never further than this many pixels from its place

	function setup(el, callout) {
		if (el._in) { return el._in; }
		el._in = callout
			? { d: 0, v: 0, drag: U(.5, .8), spring: U(.012, .025), damp: U(.9, .94) }   // floaty
			: { d: 0, v: 0, drag: U(.08, .32), spring: U(.04, .1), damp: U(.78, .88) };  // heavier, varies per block
		return el._in;
	}

	var lastY = window.scrollY, running = false;
	function frame() {
		var dy = window.scrollY - lastY;
		lastY = window.scrollY;
		var vh = window.innerHeight, moving = Math.abs(dy) > 0;
		document.querySelectorAll(".page .panel:not(.hero),.tour .panel,.pop").forEach(function (el) {
			var s = setup(el, el.classList.contains("pop"));
			if (dy) {
				var r = el.getBoundingClientRect();
				if (r.bottom < -200 || r.top > vh + 200) { s.d = 0; s.v = 0; el.style.translate = ""; return; }
				s.d += dy * s.drag;
			}
			s.v = (s.v - s.d * s.spring) * s.damp;
			s.d = Math.max(-MAX, Math.min(MAX, s.d + s.v));
			if (Math.abs(s.d) < .1 && Math.abs(s.v) < .1) { s.d = 0; s.v = 0; el.style.translate = ""; return; }
			moving = true;
			el.style.translate = "0 " + s.d.toFixed(1) + "px";
		});
		if (moving) { requestAnimationFrame(frame); } else { running = false; }
	}
	window.addEventListener("scroll", function () {
		if (!running) { running = true; requestAnimationFrame(frame); }
	}, { passive: true });
})();
