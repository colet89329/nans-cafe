/* Nan's Cafe — small, quiet interactions */

(function () {
  "use strict";

  /* sticky header shadow */
  var header = document.querySelector(".site-header");
  var toTop = document.querySelector(".to-top");

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-stuck", y > 12);
    if (toTop) toTop.classList.toggle("is-visible", y > 700);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* menu tabs */
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".tab"));
  var panels = Array.prototype.slice.call(document.querySelectorAll(".menu-panel"));

  function selectTab(tab) {
    var target = tab.getAttribute("aria-controls");
    tabs.forEach(function (t) {
      t.setAttribute("aria-selected", String(t === tab));
      t.tabIndex = t === tab ? 0 : -1;
    });
    panels.forEach(function (p) {
      p.classList.toggle("is-active", p.id === target);
      p.hidden = p.id !== target;
    });
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () {
      selectTab(tab);
    });
    tab.addEventListener("keydown", function (e) {
      var next = null;
      if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === "Home") next = tabs[0];
      if (e.key === "End") next = tabs[tabs.length - 1];
      if (next) {
        e.preventDefault();
        next.focus();
        selectTab(next);
      }
    });
  });

  /* deep link: /#lunch or /#drinks opens that tab */
  function openFromHash() {
    var hash = (window.location.hash || "").replace("#", "").toLowerCase();
    var map = { breakfast: "panel-breakfast", lunch: "panel-lunch", drinks: "panel-drinks" };
    if (map[hash]) {
      var tab = tabs.filter(function (t) {
        return t.getAttribute("aria-controls") === map[hash];
      })[0];
      if (tab) selectTab(tab);
    }
  }
  window.addEventListener("hashchange", openFromHash);
  openFromHash();

  /* today's row in the hours table */
  var hours = document.querySelector(".hours");
  if (hours) {
    var today = new Date().getDay(); // 0 Sun … 6 Sat
    var row = hours.querySelector('tr[data-day="' + today + '"]');
    if (row) {
      Array.prototype.forEach.call(row.children, function (cell) {
        cell.classList.add("today");
      });
    }
  }

  /* open / closed pill — open every day 7:00 to 14:00 */
  var pill = document.querySelector(".open-pill");
  if (pill) {
    var now = new Date();
    var minutes = now.getHours() * 60 + now.getMinutes();
    var isOpen = minutes >= 7 * 60 && minutes < 14 * 60;
    pill.classList.toggle("closed", !isOpen);
    var label = pill.querySelector("span:last-child");
    if (label) {
      label.textContent = isOpen
        ? "Open now · until 2:00 pm"
        : minutes < 7 * 60
        ? "Closed · opens today at 7:00 am"
        : "Closed · back tomorrow at 7:00 am";
    }
  }

  /* reveal on scroll */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
    );
    reveals.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 6, 4) * 55 + "ms";
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-in");
    });
  }
})();
