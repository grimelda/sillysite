/* main.js: shared helpers and the "organised chaos" layout.
   Everything here is cosmetic: the site still works if this file fails. */
(function () {
	"use strict";

	var Silly = window.Silly = {};
	var root = document.documentElement;

	/* Random numbers. A new seed on every page load means a new arrangement on every visit. */
	var seed = Math.random() * 4294967296 | 0;
	Silly.R = function () {
		seed |= 0; seed = seed + 0x6D2B79F5 | 0;
		var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
		t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
	Silly.U = function (a, b) { return a + (b - a) * Silly.R(); };
	var R = Silly.R, U = Silly.U;

	/* 1. Starburst outline for the sound-effect bursts (CSS variable --burst) */
	var points = [];
	for (var i = 0; i < 32; i++) {
		var angle = i / 16 * Math.PI;
		var radius = i % 2 ? 29 : 50 - (i % 4 === 0 ? 5 : 0);
		points.push((50 + radius * Math.cos(angle)).toFixed(1) + "% " + (50 + radius * Math.sin(angle)).toFixed(1) + "%");
	}
	root.style.setProperty("--burst", "polygon(" + points.join(",") + ")");

	/* 2. CMYK halftone screens: jittered dots that swell and shrink across the page (CSS variable --screens) */
	(function () {
		var step = 24, cells = 20, svg = "";
		var inks = [ // colour, opacity, x offset, y offset, wave frequency
			["0,200,240", .26, 0, 0, 2],
			["255,43,181", .22, 12, 8, 3],
			["255,225,0", .4, 6, 16, 1]
		];
		inks.forEach(function (ink) {
			var dots = "";
			for (var gx = 0; gx < cells; gx++) {
				for (var gy = 0; gy < cells; gy++) {
					if (R() < .08) { continue; } // a few dots missing
					var x = gx * step + ink[2] + U(-4, 4);
					var y = gy * step + ink[3] + U(-4, 4);
					var wave = .5 + .5 * Math.sin(6.2832 * (ink[4] * x / 480 + y / 480 * (ink[4] % 2 + 1)));
					var r = .9 + 2.6 * wave + U(-.3, .3);
					dots += "<circle cx='" + x.toFixed(1) + "' cy='" + y.toFixed(1) + "' r='" + r.toFixed(1) + "'/>";
				}
			}
			svg += "<g fill='rgb(" + ink[0] + ")' fill-opacity='" + ink[1] + "'>" + dots + "</g>";
		});
		svg = "<svg xmlns='http://www.w3.org/2000/svg' width='480' height='480'>" + svg + "</svg>";
		root.style.setProperty("--screens", 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")');
	})();

	/* 3. Blocks: slightly different tilt, width and position each time. Width follows the amount of text.
	   Blocks sit around the middle, each pushed a random bit to the left or right. */
	document.querySelectorAll(".panel").forEach(function (el) {
		var s = el.style;
		var chars = el.textContent.length;
		var width = el.classList.contains("hero") ? 86 : Math.min(96, Math.max(46, 34 + chars * .15 + U(-5, 5)));
		s.setProperty("--rot", U(-2.4, 2.4).toFixed(2) + "deg");
		s.setProperty("--w", width.toFixed(0) + "%");
		var room = (100 - width) / 2;
		s.setProperty("--ml", (room + U(-.75, .75) * room).toFixed(0) + "%");
		s.setProperty("--fb", (el.querySelector("form") ? 380 : Math.min(400, Math.max(230, 150 + chars * 1.1 + U(-20, 20)))).toFixed(0) + "px");
		s.setProperty("--mt", U(-6, 30).toFixed(0) + "px");
	});

	/* 4. Menu links float at slightly different heights and angles */
	document.querySelectorAll("#nav a").forEach(function (a) {
		a.style.setProperty("--r", U(-4, 4).toFixed(1) + "deg");
		a.style.setProperty("--y", U(-10, 12).toFixed(0) + "px");
		a.style.setProperty("--fs", U(13, 16).toFixed(1) + "px");
	});

	/* 5. Sunburst rays in a corner of the important blocks, alternating corners */
	document.querySelectorAll(".panel.purple,.panel.green,.page>.panel.cyan,.page>.panel.yellow").forEach(function (el, i) {
		el.classList.add(i % 2 ? "sun-b" : "sun");
	});
})();
