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

	function turn(id, degrees) {
		document.getElementById(id).style.transform = "rotate(" + (degrees - 90) + "deg)";
	}
	function tick() {
		var e = Date.now() / 1000 - t0 + offset;
		turn("ss", base.s + e * 6);
		turn("mm", base.m + e * .1);
		turn("hh", base.h + e / 120);
	}
	function jump() {
		offset = R() < .2 ? 0 : (R() < .5 ? -1 : 1) * U(100, 500);
		tick();
		setTimeout(jump, U(12000, 20000));
	}
	tick();
	setInterval(tick, 1000);
	setTimeout(jump, U(12000, 20000));
})();
