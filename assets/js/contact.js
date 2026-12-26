/* contact.js: shows the "sent" note after the form was sent, and builds the email link
   from two halves (see email_user and email_domain in _data/site.yml) so robots can't harvest it. */
(function () {
	"use strict";
	if (location.search.indexOf("sent=1") > -1) {
		var note = document.getElementById("sent");
		if (note) { note.hidden = false; }
	}
	document.querySelectorAll("a.mail[data-u]").forEach(function (a) {
		var address = a.getAttribute("data-u") + "@" + a.getAttribute("data-d");
		a.href = "mailto:" + address;
		a.title = address;
	});
})();
