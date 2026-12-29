/* manifesto.js: the manifesto as a collage that is cut and pasted a little differently on every visit.

   - Every **starred** phrase (a <strong>) gets a random look: a paper cut-out, a marker swipe, a stamp,
     ransom-note letters, a circle drawn around it, a big misprinted word, a typewriter strip or fancy italics.
   - Now and then a plain word is picked by chance and gets a different colour and font.
   - Each paper clipping is tilted a little, and its heading is a cut-out label.
   - The looks appear only when a clipping scrolls into view, one phrase after another, so the text
     changes as you read. Each pop is a single short animation: nothing keeps running afterwards.
   Off (looks shown at once, no animation) when the visitor asked their device for reduced motion. */
(function () {
	"use strict";
	var page = document.querySelector(".manifesto-page");
	if (!page) { return; }
	var R = Silly.R, U = Silly.U;
	function pick(list) { return list[Math.floor(R() * list.length)]; }
	var still = window.matchMedia("(prefers-reduced-motion:reduce)").matches;

	// bright colours for paper and marker, deep colours for coloured letters on the cream paper
	var BRIGHT = ["#ff2bb5", "#00e5ff", "#ffe81a", "#3ddc84", "#ff7a1a", "#b28cff"];
	var DEEP = ["#d4108f", "#6b2fd6", "#0071a8", "#d94f00", "#0b8a4a", "#1a1030"];
	var FONTS = ['"Archivo Black",sans-serif', '"Comic Relief",sans-serif', 'Georgia,"Times New Roman",serif', 'ui-monospace,Menlo,Consolas,monospace'];
	var LOOKS = ["cut", "marker", "stamp", "ransom", "circle", "big", "type", "fancy"];

	var last = "";
	function look(text) {
		var options = LOOKS.filter(function (l) {
			if (l === last) { return false; }
			if (l === "ransom" && text.length > 16) { return false; }   // ransom letters only for short bits
			if ((l === "big" || l === "stamp" || l === "circle") && text.length > 30) { return false; }
			return true;
		});
		return last = pick(options);
	}

	function dress(el, kind) {
		el.classList.add("cl", kind);
		el.style.setProperty("--r", U(-5, 5).toFixed(1) + "deg");
		el.style.setProperty("--c", pick(kind === "cut" || kind === "marker" || kind === "type" ? BRIGHT : DEEP));
		if (kind === "ransom") {
			var t = el.textContent;
			el.textContent = "";
			for (var i = 0; i < t.length; i++) {
				var ch = document.createElement("i");
				ch.textContent = t[i];
				if (t[i] !== " ") {
					ch.style.setProperty("--lb", R() < .7 ? pick(BRIGHT) : "#fffaf0");
					ch.style.setProperty("--lf", pick(FONTS));
					ch.style.setProperty("--lr", U(-9, 9).toFixed(0) + "deg");
					ch.style.setProperty("--ls", U(.95, 1.25).toFixed(2));
				}
				el.appendChild(ch);
			}
		}
	}

	// a plain word picked by chance: just another colour and font
	function nudgeOne(p) {
		var words = [];
		var walk = document.createTreeWalker(p, NodeFilter.SHOW_TEXT, {
			acceptNode: function (n) { return n.parentNode.closest("strong,a,.cl") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }
		});
		var n;
		while ((n = walk.nextNode())) {
			var re = /[A-Za-z]{6,}/g, m;
			while ((m = re.exec(n.nodeValue))) { words.push([n, m.index, m[0].length]); }
		}
		if (!words.length) { return; }
		var w = pick(words), r = document.createRange();
		r.setStart(w[0], w[1]);
		r.setEnd(w[0], w[1] + w[2]);
		var span = document.createElement("span");
		r.surroundContents(span);
		span.classList.add("cl", "nudge");
		span.style.setProperty("--c", pick(DEEP));
		span.style.setProperty("--f", pick(FONTS));
	}

	[].forEach.call(page.querySelectorAll(".clip"), function (clip) {
		clip.style.setProperty("--tilt", U(-1.6, 1.6).toFixed(2) + "deg");
		clip.classList.add(pick(["paper", "paper", "news", "grid"]));
		var h = clip.querySelector("h2");
		if (h) { h.style.setProperty("--hc", pick(BRIGHT)); h.style.setProperty("--r", U(-3, 3).toFixed(1) + "deg"); }
		[].forEach.call(clip.querySelectorAll("p"), function (p) {
			if (R() < .55) { nudgeOne(p); }
		});
		[].forEach.call(clip.querySelectorAll("strong"), function (s) { dress(s, look(s.textContent)); });
		[].forEach.call(clip.querySelectorAll(".cl"), function (el, i) { el.style.setProperty("--d", (i * 110 + U(0, 60)).toFixed(0) + "ms"); });
	});

	function show(clip) { clip.classList.add("on"); }
	if (still || !("IntersectionObserver" in window)) {
		[].forEach.call(page.querySelectorAll(".clip"), show);
		page.classList.add("still");
		return;
	}
	var io = new IntersectionObserver(function (entries) {
		entries.forEach(function (e) { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } });
	}, { threshold: .35 });
	[].forEach.call(page.querySelectorAll(".clip"), function (c) { io.observe(c); });
})();
