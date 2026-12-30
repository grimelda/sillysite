/* agenda.js: sorts events into "Coming up" and "Already happened" with the visitor's date,
   so the page stays right even if the site has not been rebuilt for a while. */
(function () {
	"use strict";
	var upcoming = document.getElementById("upcoming");
	var past = document.getElementById("past");
	if (!upcoming || !past) { return; }

	var now = new Date();
	var pad = function (n) { return (n < 10 ? "0" : "") + n; };
	var today = now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate());

	var events = [].slice.call(document.querySelectorAll(".ev"));
	events.sort(function (a, b) { return a.getAttribute("data-day") < b.getAttribute("data-day") ? -1 : 1; });

	// data-last is the last day of the event (the same as data-day for one-day events)
	var last = function (e) { return e.getAttribute("data-last") || e.getAttribute("data-day"); };
	var coming = events.filter(function (e) { return last(e) >= today; }).reverse(); // furthest away first
	var gone = events.filter(function (e) { return last(e) < today; });                // oldest first
	coming.forEach(function (e) { upcoming.appendChild(e); });
	gone.forEach(function (e) { past.appendChild(e); });

	upcoming.querySelector(".none").hidden = coming.length > 0;
	past.hidden = gone.length === 0;
})();
