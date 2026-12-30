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

	/* 2. Print textures, drawn once on a small canvas and used as plain images (much lighter than SVG):
	   --screens: CMYK halftone dots that swell and shrink across the page, a few missing
	   --noise:   ink speckle for the overlay on top of everything */
	(function () {
		var c = document.createElement("canvas");
		if (!c.getContext) { return; }
		var step = 24, cells = 20, size = step * cells;
		c.width = c.height = size;
		var g = c.getContext("2d");
		var inks = [ // colour, opacity, x offset, y offset, wave frequency
			["0,200,240", .26, 0, 0, 2],
			["255,43,181", .22, 12, 8, 3],
			["255,225,0", .4, 6, 16, 1]
		];
		inks.forEach(function (ink) {
			g.fillStyle = "rgba(" + ink[0] + "," + ink[1] + ")";
			for (var gx = 0; gx < cells; gx++) {
				for (var gy = 0; gy < cells; gy++) {
					if (R() < .08) { continue; } // a few dots missing
					var x = gx * step + ink[2] + U(-4, 4);
					var y = gy * step + ink[3] + U(-4, 4);
					var wave = .5 + .5 * Math.sin(6.2832 * (ink[4] * x / size + y / size * (ink[4] % 2 + 1)));
					var r = .9 + 2.6 * wave + U(-.3, .3);
					g.beginPath(); g.arc(x % size, y % size, r, 0, 6.2832); g.fill();
				}
			}
		});
		root.style.setProperty("--screens", "url(" + c.toDataURL("image/png") + ")");

		var n = document.createElement("canvas"), ns = 128;
		n.width = n.height = ns;
		var ng = n.getContext("2d"), img = ng.createImageData(ns, ns);
		for (var i = 0; i < img.data.length; i += 4) {
			var a = R();
			img.data[i + 3] = a * a * a * 90; // mostly clear, a few dark specks
		}
		ng.putImageData(img, 0, 0);
		root.style.setProperty("--noise", "url(" + n.toDataURL("image/png") + ")");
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
		s.setProperty("--ml", (room + U(-.75, .75) * (el.classList.contains("hero") ? .3 : 1) * room).toFixed(0) + "%");
		s.setProperty("--fb", (el.querySelector("form") ? 380 : Math.min(400, Math.max(230, 150 + chars * 1.1 + U(-20, 20)))).toFixed(0) + "px");
		s.setProperty("--mt", U(-6, 30).toFixed(0) + "px");
	});

	/* 3a. Cards in a group are pinned up by hand, like on a board: each sits a bit higher or lower,
	   a bit to the side, more tilted, in its own size, with a strip of tape on top. */
	document.querySelectorAll(".grid>.panel").forEach(function (el) {
		var s = el.style, narrow = window.innerWidth < 600;
		s.setProperty("--mt", U(narrow ? -4 : -14, narrow ? 26 : 70).toFixed(0) + "px");
		s.setProperty("--nx", U(narrow ? -6 : -26, narrow ? 6 : 26).toFixed(0) + "px");
		s.setProperty("--rot", U(-3.6, 3.6).toFixed(2) + "deg");
		if (!el.classList.contains("sized")) { s.setProperty("--fb", (parseFloat(s.getPropertyValue("--fb")) * U(.85, 1.25)).toFixed(0) + "px"); }
		s.setProperty("--sz", U(.86, 1).toFixed(3));                    // Home cards: a little smaller or bigger
		var tape = document.createElement("i");
		tape.className = "tape";
		tape.setAttribute("aria-hidden", "true");
		tape.style.setProperty("--tl", U(28, 62).toFixed(0) + "%");
		tape.style.setProperty("--tr", U(-12, 12).toFixed(1) + "deg");
		el.appendChild(tape);
	});

	/* 3a'. Pinned cards may be messy, but never touch: after layout, any two cards that come closer
	   than a hand's breadth lose their sideways nudge, then most of their tilt, until they are clear. */
	function unclash() {
		document.querySelectorAll(".grid").forEach(function (g) {
			var cards = [].slice.call(g.children).filter(function (c) { return c.classList.contains("panel"); });
			for (var pass = 0; pass < 4; pass++) {
				var clash = false;
				for (var i = 0; i < cards.length; i++) for (var j = i + 1; j < cards.length; j++) {
					var a = cards[i].getBoundingClientRect(), b = cards[j].getBoundingClientRect(), m = 16;
					if (a.left < b.right + m && b.left < a.right + m && a.top < b.bottom + m && b.top < a.bottom + m) {
						clash = true;
						[cards[i], cards[j]].forEach(function (c) {
							var st = c.style;
							if (pass === 0) st.setProperty("--nx", "0px");
							else st.setProperty("--rot", (parseFloat(st.getPropertyValue("--rot")) * .4).toFixed(2) + "deg");
							if (pass === 2) st.setProperty("--sz", ".9");
						});
					}
				}
				if (!clash) break;
			}
		});
	}
	unclash();
	document.querySelectorAll(".panel.intro").forEach(function (el) { el.style.setProperty("--nx", U(-14, 14).toFixed(0) + "px"); });
	window.addEventListener("load", unclash);

	/* 3b. Each block and the clock carry their own print texture, shifted a bit so no two look the same */
	document.querySelectorAll(".panel,.clock").forEach(function (el) {
		var t = document.createElement("i");
		t.className = "tex";
		t.setAttribute("aria-hidden", "true");
		t.style.setProperty("--tx", (R() * 128 | 0) + "px");
		t.style.setProperty("--ty", (R() * 128 | 0) + "px");
		el.appendChild(t);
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

/* The speech bubble on each page's title banner can be picked up and thrown around too, like the dubs.
   It stays where it lands (until the page is loaded again). */
(function () {
	"use strict";
	document.querySelectorAll(".hero>.bubble").forEach(function (el) {
		var dx = 0, dy = 0, sx, sy, ox, oy, vx = 0, vy = 0, lx, ly, lt, glide, down = false;
		function place() { el.style.translate = dx.toFixed(1) + "px " + dy.toFixed(1) + "px"; }
		el.addEventListener("pointerdown", function (e) {
			if (e.button && e.button !== 0) { return; }
			cancelAnimationFrame(glide);
			down = true;
			el.classList.add("held");
			el.setPointerCapture(e.pointerId);
			sx = lx = e.clientX; sy = ly = e.clientY; ox = dx; oy = dy; lt = e.timeStamp; vx = vy = 0;
			e.preventDefault();
		});
		el.addEventListener("pointermove", function (e) {
			if (!down) { return; }
			dx = ox + e.clientX - sx; dy = oy + e.clientY - sy; place();
			var dt = Math.max(1, e.timeStamp - lt);
			vx = vx * .5 + (e.clientX - lx) / dt * 8; vy = vy * .5 + (e.clientY - ly) / dt * 8;
			lx = e.clientX; ly = e.clientY; lt = e.timeStamp;
		});
		function drop(e) {
			if (!down) { return; }
			down = false;
			el.classList.remove("held");
			if (e.timeStamp - lt > 80) { vx = vy = 0; }
			(function step() {
				vx *= .87; vy *= .87;
				if (Math.abs(vx) < .2 && Math.abs(vy) < .2) { return; }
				var r = el.getBoundingClientRect(), vw = document.documentElement.clientWidth;
				if ((r.left + r.width / 2 < 0 && vx < 0) || (r.left + r.width / 2 > vw && vx > 0)) { vx = 0; } // half off screen at most
				dx += vx; dy += vy; place();
				glide = requestAnimationFrame(step);
			})();
		}
		el.addEventListener("pointerup", drop);
		el.addEventListener("pointercancel", drop);
	});
})();
