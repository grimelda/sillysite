/* callouts.js: comic speech bubbles and bursts that appear and vanish over the edges of the blocks.
   The texts come from _data/callouts.yml. */
(function () {
	"use strict";
	var data = {};
	try { data = JSON.parse(document.getElementById("callout-texts").textContent); } catch (e) {}
	// two kinds of speech bubble: short shouts (capitals) and longer lines (as written)
	var bubbles = [];
	(data.short || []).forEach(function (t) { bubbles.push([t, "short"]); });
	(data.long || []).forEach(function (t) { bubbles.push([t, "long"]); });
	(data.bubbles || []).forEach(function (t) { bubbles.push([t, t.length <= 24 ? "short" : "long"]); });
	var bursts = data.bursts || [];
	var R = Silly.R, U = Silly.U;
	var wrap = document.querySelector(".wrap");
	if (!wrap) { return; }

	/* Each list is dealt like a shuffled deck: every text comes once before any comes again, and a new
	   round never starts with the one just shown. The deck is kept for the visit (sessionStorage), so it
	   carries on from page to page instead of starting over. */
	function deal(name, list) {
		var key = "silly-deck-" + name + "-" + list.length, deck = [], last = -1;
		try { var st = JSON.parse(sessionStorage.getItem(key) || "{}"); deck = st.d || []; last = st.l == null ? -1 : st.l; } catch (e) {}
		var shown = [].map.call(document.querySelectorAll(".pop"), function (o) { return o._text; });
		for (var tries = 0; tries < 3; tries++) {
			if (!deck.length) {
				for (var k = 0; k < list.length; k++) { deck.push(k); }
				for (var a = deck.length - 1; a > 0; a--) { var b = Math.floor(R() * (a + 1)), t = deck[a]; deck[a] = deck[b]; deck[b] = t; }
				if (deck.length > 1 && deck[deck.length - 1] === last) { deck.unshift(deck.pop()); } // dealt from the end
			}
			var i = deck.pop();
			if (shown.indexOf(i + name) < 0 || !deck.length) { break; }
			deck.unshift(i); // on screen right now: put it at the bottom of the deck
		}
		try { sessionStorage.setItem(key, JSON.stringify({ d: deck, l: i })); } catch (e) {}
		return i;
	}

	function pop() {
		// a .quiet block (the Lebanon card) never gets a callout on or near it
		var panels = [].filter.call(document.querySelectorAll(".panel:not(.quiet)"), function (p) {
			var r = p.getBoundingClientRect();
			return r.height && r.bottom > 60 && r.top < window.innerHeight - 60;
		});
		var isBurst = R() < .4;
		var list = isBurst ? bursts : bubbles;

		if (!document.hidden && panels.length && list.length && document.querySelectorAll(".pop").length < 3) {
			var el = document.createElement("div");
			var idx = deal(isBurst ? "burst" : "bubble", list);
			var text = list[idx];
			el._text = idx + (isBurst ? "burst" : "bubble");
			el.className = "pop";
			el.setAttribute("aria-hidden", "true");
			el.style.setProperty("--pr", U(-9, 9).toFixed(1) + "deg");
			if (isBurst) {
				var size = U(105, 165);
				el.innerHTML = '<span class="sfx ' + ["", "y", "c"][Math.floor(R() * 3)] + '" style="width:' + size + "px;height:" + size + 'px"><b></b></span>';
				el.querySelector("b").textContent = text;
			} else {
				// "Line — Artist": the artist goes on its own small line under the quote
				var kind = text[1]; text = text[0];
				// the source comes after a dash with spaces around it (any kind: - – — ―); hyphenated-words stay whole
				var m = text.match(/^(.*\S)\s+[-\u2010-\u2015]{1,2}\s+(\S[^\u2010-\u2015]*)$/);
				var parts = m ? [m[1], m[2]] : [text];
				el.innerHTML = '<div class="bubble"><q></q></div>';
				el.querySelector("q").textContent = parts[0];
				el.firstChild.classList.add(kind); // short shouts bold, longer lines lighter and as written
				if (kind === "short" && R() < .5) { el.firstChild.classList.add("lower"); } // half the shouts in CAPITALS, half as written
				if (parts[1]) {
					var by = document.createElement("span");
					by.className = "by";
					by.textContent = parts[1];
					el.firstChild.appendChild(by);
					el.firstChild.classList.add("has-by");
				}
			}
			wrap.appendChild(el);

			/* Find a spot on the edge of a visible block. Try many random spots and take the first one that
			   covers nothing: no other callout, no text, title, link or form field, counting the whole callout
			   (bubble, tail and source tag). If there is no such spot, this callout is skipped. */
			var wr = wrap.getBoundingClientRect();
			var w = el.offsetWidth, h = el.offsetHeight, vw = document.documentElement.clientWidth, vh = window.innerHeight;
			var m = 14 + h * .1; // room for the tilt and the wobble
			var others = [].map.call(document.querySelectorAll(".pop:not(.out),.hero>.bubble,.panel>.sfx"), function (o) { return o === el ? null : o.getBoundingClientRect(); }).filter(Boolean);
			var quiet = [].map.call(document.querySelectorAll(".quiet"), function (q) { return q.getBoundingClientRect(); });
			var keep = [].map.call(document.querySelectorAll("h1,h2,h3,.strip,a,button,input,textarea,select,label,.num"), function (k) { return k.getBoundingClientRect(); })
				.filter(function (r) { return r.width && r.bottom > 0 && r.top < vh; });
			// running text counts too, line by line (each line's own box, so the gaps between lines and around short lines stay usable)
			[].forEach.call(document.querySelectorAll("p,li,dd,dt,blockquote,figcaption,td,th,.dots-label,footer"), function (t) {
				var tr = t.getBoundingClientRect();
				if (!tr.height || tr.bottom < 0 || tr.top > vh) { return; }
				var rg = document.createRange();
				rg.selectNodeContents(t);
				[].forEach.call(rg.getClientRects(), function (r) { if (r.width > 2 && r.bottom > 0 && r.top < vh) { keep.push(r); } });
			});
			// the tail and the source tag hang below a speech bubble, and the tilt adds a little all round
			var below = isBurst ? 10 : 40, side = 12;
			function overlap(x, y, r, pad) {
				var ox = Math.min(x + w + side + pad, r.right) - Math.max(x - side - pad, r.left);
				var oy = Math.min(y + h + below + pad, r.bottom) - Math.max(y - 8 - pad, r.top);
				return ox > 0 && oy > 0 ? ox * oy : 0;
			}
			var best = null, host = null;
			for (var t = 0; t < 80 && !best; t++) {
				var panel = panels[Math.floor(R() * panels.length)], box = panel.getBoundingClientRect();
				var edge = Math.floor(R() * 4), x, y;
				if (edge === 0) { x = box.right - w * U(.25, .5); y = U(box.top - h * .2, box.bottom - h * .6); }
				else if (edge === 1) { x = box.left - w * U(.5, .75); y = U(box.top - h * .2, box.bottom - h * .6); }
				else if (edge === 2) { x = U(box.left, box.right - w * .6); y = box.top - h * U(.5, .7); }
				else { x = U(box.left, box.right - w * .6); y = box.bottom - h * U(.25, .45); }
				x = Math.max(m, Math.min(x, vw - w - m));
				if (y < 10 || y + h + below > vh - 10) { continue; }          // fully on screen
				if (others.some(function (r) { return overlap(x, y, r, 24); })) { continue; } // never on another callout
				if (quiet.some(function (r) { return overlap(x, y, r, 30); })) { continue; } // never on a quiet block
				if (keep.some(function (r) { return overlap(x, y, r, 6); })) { continue; }   // never on words
				best = [x, y]; host = panel;
			}
			if (!best) { el.remove(); setTimeout(pop, U(1200, 2400)); return; }
			el.style.left = (best[0] - wr.left) + "px";
			if (!isBurst && best[0] + w / 2 < vw / 2) { el.firstChild.classList.add("flip"); } // left half: mirror the bubble, tail to the right
			el.style.top = (best[1] - wr.top) + "px";
			el._host = host; // inertia.js moves the callout together with its block, so it never drifts onto words

			// how long it stays: longer quotes stay longer, so there is time to read them
			el._stay = isBurst ? U(3500, 5500) : Math.min(15000, U(3500, 5000) + text.length * 55);
			later(el);
			draggable(el);
		}
		setTimeout(pop, U(2200, 4800));
	}
	setTimeout(pop, 1500);

	/* the timer that makes a callout disappear; dragging it starts the timer again */
	function later(el) {
		clearTimeout(el._t);
		el._t = setTimeout(function () {
			if (el._dragging) { return later(el); }
			el.classList.add("out");
			setTimeout(function () { el.remove(); }, 280);
		}, el._stay);
	}

	/* Visitors can pick a callout up and throw it around. A press gives a little squeeze; when let go it
	   glides on for a moment and slows down. Once moved, it no longer follows its block (inertia.js). */
	function draggable(el) {
		var sx, sy, ox, oy, vx = 0, vy = 0, lx, ly, lt, glide;
		el.addEventListener("pointerdown", function (e) {
			if (e.button && e.button !== 0) { return; }
			cancelAnimationFrame(glide);
			el._dragging = el._free = true;
			el._host = null;
			el.style.translate = "";
			el.classList.add("held");
			el.setPointerCapture(e.pointerId);
			sx = e.clientX; sy = e.clientY;
			ox = parseFloat(el.style.left) || 0; oy = parseFloat(el.style.top) || 0;
			lx = sx; ly = sy; lt = e.timeStamp; vx = vy = 0;
			e.preventDefault();
		});
		el.addEventListener("pointermove", function (e) {
			if (!el._dragging) { return; }
			el.style.left = (ox + e.clientX - sx) + "px";
			el.style.top = (oy + e.clientY - sy) + "px";
			var dt = Math.max(1, e.timeStamp - lt);
			vx = vx * .5 + (e.clientX - lx) / dt * 16 * .5;   // speed in px per frame, smoothed
			vy = vy * .5 + (e.clientY - ly) / dt * 16 * .5;
			lx = e.clientX; ly = e.clientY; lt = e.timeStamp;
		});
		function drop() {
			if (!el._dragging) { return; }
			el._dragging = false;
			el.classList.remove("held");
			later(el);
			var x = parseFloat(el.style.left), y = parseFloat(el.style.top);
			var wl = wrap.getBoundingClientRect().left, vw = document.documentElement.clientWidth;
			var minX = -wl - el.offsetWidth / 2, maxX = vw - wl - el.offsetWidth / 2; // may go half off screen, no further
			(function step() {                           // glide on, slowing down softly
				vx *= .87; vy *= .87;
				if (Math.abs(vx) < .2 && Math.abs(vy) < .2) { return; }
				x = Math.max(minX, Math.min(maxX, x + vx)); y += vy;
				el.style.left = x + "px"; el.style.top = y + "px";
				glide = requestAnimationFrame(step);
			})();
		}
		el.addEventListener("pointerup", drop);
		el.addEventListener("pointercancel", drop);
	}
})();
