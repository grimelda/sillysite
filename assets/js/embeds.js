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
	/* our own contact form: send it to Google Forms in the background, then say thanks or sorry.
	   Google doesn't tell other sites whether it worked, so "sent" means it left the browser;
	   only a network failure (offline, blocked) shows the error. */
	document.querySelectorAll("form.gform").forEach(function (form) {
		form.addEventListener("submit", function (ev) {
			if (!window.fetch) { return; } // old browser: normal form post, Google shows its own thanks page
			ev.preventDefault();
			var ok = form.querySelector(".ok"), err = form.querySelector(".err"), btn = form.querySelector("button");
			ok.hidden = err.hidden = true;
			btn.disabled = true;
			var data = new FormData(form);
			var prefix = form.getAttribute("data-prefix");
			if (prefix) { // mark where the message came from, for example "[Merch idea] "
				var msg = form.querySelector("textarea");
				data.set(msg.name, prefix + msg.value);
			}
			fetch(form.action, { method: "POST", mode: "no-cors", body: data })
				.then(function () { form.reset(); ok.hidden = false; })
				.catch(function () { err.hidden = false; })
				.then(function () { btn.disabled = false; });
		});
	});

	document.querySelectorAll("a.mail[data-u]").forEach(function (a) {
		var address = a.getAttribute("data-u") + "@" + a.getAttribute("data-d");
		a.href = "mailto:" + address;
		a.title = address;
	});
})();
