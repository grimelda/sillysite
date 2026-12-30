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
