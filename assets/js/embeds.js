/* embeds.js: Ko-fi and the Google Form only load when someone opens them, so nothing from
   another site loads (or sees the visitor) until they choose to. Also builds the email link
   from two halves (email_user and email_domain in _data/site.yml) so robots can't harvest it. */
(function () {
	"use strict";
	document.querySelectorAll(".kofi-embed,.form-embed").forEach(function (d) {
		d.addEventListener("toggle", function () {
			var f = d.querySelector("iframe");
			if (d.open && f && !f.src) { f.src = f.getAttribute("data-src"); }
		});
	});
	document.querySelectorAll("a.mail[data-u]").forEach(function (a) {
		var address = a.getAttribute("data-u") + "@" + a.getAttribute("data-d");
		a.href = "mailto:" + address;
		a.title = address;
	});
})();
