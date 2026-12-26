/* contact.js: opens the Google Form inside the card, and builds the email link
   from two halves (see email_user and email_domain in _data/site.yml) so robots can't harvest it. */
(function () {
	"use strict";
	/* load the Google Form only when someone opens it */
	document.querySelectorAll(".form-embed").forEach(function (d) {
		d.addEventListener("toggle", function () {
			var f = d.querySelector("iframe");
			if (d.open && !f.src) { f.src = f.getAttribute("data-src"); }
		});
	});
	document.querySelectorAll("a.mail[data-u]").forEach(function (a) {
		var address = a.getAttribute("data-u") + "@" + a.getAttribute("data-d");
		a.href = "mailto:" + address;
		a.title = address;
	});
})();
