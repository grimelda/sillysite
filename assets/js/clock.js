/* clock.js: the clock at the bottom of the page.
   Hands are words (silly = hours, systems = minutes, sound = seconds, see template-parts/clock.php).
   Every 12-20 seconds the clock jumps 100-500 seconds away from the real time, or back to it. */
(function () {
	"use strict";
	var face = document.getElementById("fc");
	if (!face) { return; }
	var R = Silly.R, U = Silly.U;

	/* letters on the hands */
	document.querySelectorAll(".hand").forEach(function (hand) {
		hand.innerHTML = hand.getAttribute("data-word").split("").map(function (c) { return "<span>" + c + "</span>"; }).join("");
	});

	/* all twelve numerals, each printed as three offset CMY layers that multiply to dark */
	for (var n = 1; n <= 12; n++) {
		var b = document.createElement("b");
		b.className = "n";
		b.style.setProperty("--a", n * 30 + "deg");
		b.innerHTML = '<i class="c">' + n + '</i><i class="m">' + n + '</i><i class="y">' + n + "</i>";
		face.appendChild(b);
	}

	/* time */
	var offset = 0;
	var t0 = Date.now() / 1000;
	var local = t0 - new Date().getTimezoneOffset() * 60;
	var base = { s: local % 60 * 6, m: local / 60 % 60 * 6, h: local / 3600 % 12 * 30 };

	/* extra = how far a visitor turned each hand by hand (see "grab" below) */
	var extra = { ss: 0, mm: 0, hh: 0 }, now = {};
	function turn(id, degrees) {
		now[id] = degrees;
		document.getElementById(id).style.transform = "rotate(" + (degrees + extra[id] - 90) + "deg)";
	}
	function tick() {
		var e = Date.now() / 1000 - t0 + offset;
		turn("ss", base.s + e * 6);
		turn("mm", base.m + e * .1);
		turn("hh", base.h + e / 120);
	}

	/* grab: a hand can be picked up and turned with finger or mouse, like the dubs. It squeezes a bit when
	   held, spins on a little when let go, waits a few seconds, then swings back to the (silly) time. */
	var clock = face.parentNode;
	function angleAt(ev) {
		var r = clock.getBoundingClientRect();
		return Math.atan2(ev.clientY - (r.top + r.height / 2), ev.clientX - (r.left + r.width / 2)) * 180 / Math.PI;
	}
	function wrap(d) { return ((d + 540) % 360) - 180; }
	["hh", "mm", "ss"].forEach(function (id) {
		var hand = document.getElementById(id), last, lastT, vel = 0, back, spin;
		hand.addEventListener("pointerdown", function (ev) {
			ev.preventDefault();
			clearTimeout(back); cancelAnimationFrame(spin);
			hand.setPointerCapture(ev.pointerId);
			hand.classList.add("held"); hand.classList.remove("free");
			last = angleAt(ev); lastT = performance.now(); vel = 0;
		});
		hand.addEventListener("pointermove", function (ev) {
			if (!hand.classList.contains("held")) { return; }
			var a = angleAt(ev), t = performance.now(), d = wrap(a - last);
			extra[id] += d;
			vel = .6 * vel + .4 * d / Math.max(8, t - lastT) * 16;   // degrees per frame
			last = a; lastT = t;
			turn(id, now[id]);
		});
		function drop() {
			if (!hand.classList.contains("held")) { return; }
			hand.classList.remove("held"); hand.classList.add("free");
			if (performance.now() - lastT > 80) { vel = 0; }
			(function glide() {
				if (Math.abs(vel) < .2) { hand.classList.remove("free"); back = setTimeout(function () { extra[id] = 0; turn(id, now[id]); }, 4000); return; }
				extra[id] += vel; vel *= .9;
				turn(id, now[id]);
				spin = requestAnimationFrame(glide);
			})();
		}
		hand.addEventListener("pointerup", drop);
		hand.addEventListener("pointercancel", drop);
	});
	function jump() {
		offset = R() < .2 ? 0 : (R() < .5 ? -1 : 1) * U(100, 500);
		tick();
		setTimeout(jump, U(12000, 20000));
	}
	tick();
	setInterval(tick, 1000);
	setTimeout(jump, U(12000, 20000));
})();

/* The whole clock can be picked up by its face and thrown around, like the bubbles. With a mouse it moves
   straight away; with a finger, hold it for a moment first, so swiping over it still scrolls the page.
   The hands keep their own grab (above). */
(function () {
	"use strict";
	var wrap = document.querySelector(".clockwrap"), clock = wrap && wrap.querySelector(".clock");
	if (!clock) { return; }
	var dx = 0, dy = 0, sx, sy, ox, oy, vx = 0, vy = 0, lx, ly, lt, t0, glide, down = false, armed = false, hold;
	function place() { wrap.style.translate = dx.toFixed(1) + "px " + dy.toFixed(1) + "px"; }
	/* While the clock is held, the page itself must stay put. Firefox for Android otherwise keeps
	   scrolling (and pulls the page past its end) under the finger. */
	var root = document.documentElement;
	function freeze(on) {
		root.style.overflow = on ? "hidden" : "";
		root.style.overscrollBehavior = on ? "none" : "";
		document.body.style.overscrollBehavior = on ? "none" : "";
	}
	function start() { armed = true; clock.classList.add("held"); freeze(true); }
	clock.addEventListener("pointerdown", function (e) {
		if (e.target.closest(".hand,.n") || (e.button && e.button !== 0)) { return; }
		cancelAnimationFrame(glide);
		clearTimeout(home);
		down = true; armed = false; tap = false; t0 = e.timeStamp;
		sx = lx = e.clientX; sy = ly = e.clientY; ox = dx; oy = dy; lt = e.timeStamp; vx = vy = 0;
		if (e.pointerType === "mouse") { e.preventDefault(); start(); } else { hold = setTimeout(start, 280); }
		clock.setPointerCapture(e.pointerId);
	});
	clock.addEventListener("pointermove", function (e) {
		if (!down) { return; }
		if (!armed) {
			if (Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) > 10) { clearTimeout(hold); down = false; } // a swipe: let it scroll
			return;
		}
		dx = ox + e.clientX - sx; dy = oy + e.clientY - sy; place();
		var dt = Math.max(1, e.timeStamp - lt);
		vx = vx * .5 + (e.clientX - lx) / dt * 8; vy = vy * .5 + (e.clientY - ly) / dt * 8;
		lx = e.clientX; ly = e.clientY; lt = e.timeStamp;
	});
	/* touch: a finger that stays still (a hold, not a swipe) keeps the page from scrolling, so the
	   pick-up can happen. Firefox decides about scrolling on the first move of the finger. */
	clock.addEventListener("touchstart", function () {}, { passive: false });
	clock.addEventListener("touchmove", function (e) {
		if (armed) { e.preventDefault(); return; }
		if (!down || !e.touches[0]) { return; }
		var t = e.touches[0];
		if (e.timeStamp - t0 > 120 && Math.abs(t.clientX - sx) + Math.abs(t.clientY - sy) < 10) { e.preventDefault(); }
	}, { passive: false });
	function drop(e) {
		clearTimeout(hold);
		if (!down) { return; }
		down = false;
		/* a plain click or tap (no drag): may be half of a double tap, see "click" below */
		if (e.type === "pointerup" && Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) < 6 && e.timeStamp - t0 < 400 && !document.body.classList.contains("bare")) {
			armed = false; freeze(false); clock.classList.remove("held");
			tap = true;   // opened by the click that follows (browsers allow new tabs from a click)
			return;
		}
		if (!armed) { return; }
		armed = false;
		freeze(false);
		clock.classList.remove("held");
		if (e.timeStamp - lt > 80) { vx = vy = 0; }
		(function step() {
			vx *= .87; vy *= .87;
			if (Math.abs(vx) < .2 && Math.abs(vy) < .2) { home = setTimeout(goHome, 2500); return; }
			var r = clock.getBoundingClientRect(), vw = document.documentElement.clientWidth;
			if ((r.left + r.width / 2 < 0 && vx < 0) || (r.left + r.width / 2 > vw && vx > 0)) { vx = 0; }
			dx += vx; dy += vy; place();
			glide = requestAnimationFrame(step);
		})();
	}
	/* after a moment the clock floats back to where it belongs, on a soft spring with a small overshoot */
	var home;
	function goHome() {
		var hx = 0, hy = 0;
		(function step() {
			hx += -.012 * dx - .14 * hx; hy += -.012 * dy - .14 * hy;
			dx += hx; dy += hy;
			if (Math.abs(dx) < .3 && Math.abs(dy) < .3 && Math.abs(hx) < .05 && Math.abs(hy) < .05) { dx = dy = 0; place(); return; }
			place();
			glide = requestAnimationFrame(step);
		})();
	}
	/* a double click or double tap (no drag) opens the clock on its own page, in a new tab */
	var tap = false, lastTap = 0;
	clock.addEventListener("click", function (e) {
		if (!tap) { return; }
		tap = false;
		if (e.timeStamp - lastTap < 450) { lastTap = 0; window.open(clock.getAttribute("data-href"), "_blank", "noopener"); }
		else { lastTap = e.timeStamp; }
	});
	clock.addEventListener("pointerup", drop);
	clock.addEventListener("pointercancel", drop);
	clock.addEventListener("contextmenu", function (e) { if (armed || down) { e.preventDefault(); } });
})();

/* The print marks under the clock. A colour swatch knocks that ink of the clock out of register for a
   moment (it springs back); the black one gives the clock a little shake; a crosshair spins and
   misprints all three inks at once. */
(function () {
	"use strict";
	var clock = document.querySelector(".clock"), reg = document.querySelector("footer .reg");
	if (!clock || !reg) { return; }
	var U = Silly.U, inks = ["c", "m", "y"], timers = {};
	function knock(ink, far) {
		var a = U(0, Math.PI * 2), d = U(.02, far ? .05 : .045);
		clock.style.setProperty("--" + ink + "x", (Math.cos(a) * d).toFixed(4));
		clock.style.setProperty("--" + ink + "y", (Math.sin(a) * d).toFixed(4));
		clearTimeout(timers[ink]);
		timers[ink] = setTimeout(function () {
			clock.style.setProperty("--" + ink + "x", "0");
			clock.style.setProperty("--" + ink + "y", "0");
		}, 1300);
	}
	function bump(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
	[].forEach.call(reg.querySelectorAll("i"), function (sw, k) {
		sw.addEventListener("click", function () {
			bump(sw, "hop");
			if (k < 3) { knock(inks[k]); } else { bump(clock, "shake"); }
		});
	});
	[].forEach.call(reg.querySelectorAll("em"), function (x) {
		x.addEventListener("click", function () {
			bump(x, "spin");
			inks.forEach(function (ink) { knock(ink, true); });
		});
	});
})();

/* The numbers on the face can be swapped: pick one up and drop it on another and they trade places.
   Time is silly, so every visit starts with one pair already swapped. */
(function () {
	"use strict";
	var nums = [].slice.call(document.querySelectorAll(".face .n"));
	if (nums.length < 12) { return; }
	var R = Silly.R;
	function swap(a, b) {
		var t = a.innerHTML; a.innerHTML = b.innerHTML; b.innerHTML = t;
		[a, b].forEach(function (el) { el.classList.remove("landed"); void el.offsetWidth; el.classList.add("landed"); });
	}
	var i = R() * 12 | 0, j = (i + 1 + (R() * 11 | 0)) % 12;
	swap(nums[i], nums[j]);
	nums.forEach(function (n) { n.classList.remove("landed"); });

	nums.forEach(function (el) {
		var sx, sy, down = false;
		el.addEventListener("pointerdown", function (e) {
			if (e.button && e.button !== 0) { return; }
			down = true; sx = e.clientX; sy = e.clientY;
			el.classList.add("held");
			el.setPointerCapture(e.pointerId);
			e.preventDefault(); e.stopPropagation();
		});
		el.addEventListener("pointermove", function (e) {
			if (!down) { return; }
			el.style.translate = (e.clientX - sx) + "px " + (e.clientY - sy) + "px";
			var t = target(e);
			nums.forEach(function (n) { n.classList.toggle("over", n === t); });
		});
		function target(e) {
			var best = null, bd = Infinity;
			nums.forEach(function (n) {
				if (n === el) { return; }
				var r = n.getBoundingClientRect(), d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
				if (d < bd) { bd = d; best = n; }
			});
			return bd < el.offsetHeight * 1.3 ? best : null;
		}
		function drop(e) {
			if (!down) { return; }
			down = false;
			var t = target(e);
			nums.forEach(function (n) { n.classList.remove("over"); });
			el.classList.remove("held");
			el.style.translate = "";
			if (t) { swap(el, t); }
		}
		el.addEventListener("pointerup", drop);
		el.addEventListener("pointercancel", drop);
	});
})();
