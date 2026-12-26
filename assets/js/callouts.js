/* callouts.js: comic speech bubbles and bursts that appear and vanish over the edges of the blocks.
   The texts come from _data/callouts.yml. */
(function () {
	"use strict";
	var data = {};
	try { data = JSON.parse(document.getElementById("callout-texts").textContent); } catch (e) {}
	var bubbles = data.bubbles || [];
	var bursts = data.bursts || [];
	var R = Silly.R, U = Silly.U;
	var wrap = document.querySelector(".wrap");
	if (!wrap) { return; }

	function pop() {
		var panels = [].filter.call(document.querySelectorAll(".panel"), function (p) {
			var r = p.getBoundingClientRect();
			return r.height && r.bottom > 60 && r.top < window.innerHeight - 60;
		});
		var isBurst = R() < .4;
		var list = isBurst ? bursts : bubbles;

		if (!document.hidden && panels.length && list.length && document.querySelectorAll(".pop").length < 3) {
			var el = document.createElement("div");
			var text = list[Math.floor(R() * list.length)];
			el.className = "pop";
			el.setAttribute("aria-hidden", "true");
			el.style.setProperty("--pr", U(-9, 9).toFixed(1) + "deg");
			if (isBurst) {
				var size = U(105, 165);
				el.innerHTML = '<span class="sfx ' + ["", "y", "c"][Math.floor(R() * 3)] + '" style="width:' + size + "px;height:" + size + 'px"><b></b></span>';
				el.querySelector("b").textContent = text;
			} else {
				// "Line — Artist": the artist goes on its own small line under the quote
				var parts = text.split(" — ");
				el.innerHTML = '<div class="bubble"><q></q></div>';
				el.querySelector("q").textContent = parts[0];
				if (parts[1]) {
					var by = document.createElement("span");
					by.className = "by";
					by.textContent = parts[1];
					el.firstChild.appendChild(by);
				}
			}
			wrap.appendChild(el);

			/* sit on the edge of a random visible block: 0 right, 1 left, 2 top, 3 bottom */
			var box = panels[Math.floor(R() * panels.length)].getBoundingClientRect();
			var wr = wrap.getBoundingClientRect();
			var w = el.offsetWidth, h = el.offsetHeight, side = Math.floor(R() * 4), x, y;
			if (side === 0) { x = box.right - w * U(.25, .5); y = U(box.top - h * .2, box.bottom - h * .6); }
			else if (side === 1) { x = box.left - w * U(.5, .75); y = U(box.top - h * .2, box.bottom - h * .6); }
			else if (side === 2) { x = U(box.left, box.right - w * .6); y = box.top - h * U(.5, .7); }
			else { x = U(box.left, box.right - w * .6); y = box.bottom - h * U(.25, .45); }
			// keep the whole callout inside the page, also on narrow phone screens
			var vw = document.documentElement.clientWidth;
			var m = 14 + h * .1; // room for the tilt and the wobble
			x = Math.max(m, Math.min(x, vw - w - m));
			el.style.left = (x - wr.left) + "px";
			el.style.top = (y - wr.top) + "px";

			setTimeout(function () {
				el.classList.add("out");
				setTimeout(function () { el.remove(); }, 280);
			}, U(3500, 6500));
		}
		setTimeout(pop, U(2200, 4800));
	}
	setTimeout(pop, 1500);
})();
