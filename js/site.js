(function () {
  var L = window.LINKS || {};
  function esc(s){return String(s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");}

  // Fill link slots from js/config.js (real link if a URL is given, dashed placeholder otherwise)
  var slots = document.querySelectorAll(".linkslot");
  for (var i = 0; i < slots.length; i++) {
    var n = slots[i], key = n.getAttribute("data-link"), v = String(L[key] || "").replace(/^\s+|\s+$/g, "");
    var el;
    if (v) {
      el = document.createElement("a");
      if (key === "email") { el.href = "mailto:" + v; } else { el.href = v; el.target = "_blank"; el.rel = "noopener noreferrer"; }
      el.className = "btn btn-sm " + (n.getAttribute("data-primary") ? "btn-primary" : "btn-soft");
      el.textContent = n.getAttribute("data-label");
    } else {
      el = document.createElement("span");
      el.className = "btn btn-sm btn-ph";
      el.textContent = "[" + n.getAttribute("data-ph") + "]";
    }
    n.parentNode.replaceChild(el, n);
  }

  // Profile photo
  var photo = String(L.photo || "").replace(/^\s+|\s+$/g, "");
  if (photo) {
    var orbs = document.querySelectorAll(".orb");
    for (var j = 0; j < orbs.length; j++) { orbs[j].innerHTML = '<img src="' + esc(photo) + '" alt="Sahana Patil">'; orbs[j].setAttribute("aria-hidden", "false"); }
    var notes = document.querySelectorAll(".photo-note");
    for (var k = 0; k < notes.length; k++) { notes[k].parentNode.removeChild(notes[k]); }
  }

  // Menu: mobile toggle and dropdowns
  var menu = document.getElementById("menu"), burger = document.getElementById("burger");
  function closeSubs() { var o = menu.querySelectorAll(".has-sub.open"); for (var a = 0; a < o.length; a++) o[a].classList.remove("open"); }
  burger.addEventListener("click", function () { var s = menu.classList.toggle("show"); burger.setAttribute("aria-expanded", s ? "true" : "false"); });
  var cs = menu.querySelectorAll(".caret");
  for (var c = 0; c < cs.length; c++) {
    cs[c].addEventListener("click", function (e) { e.stopPropagation(); var li = this.parentNode, was = li.classList.contains("open"); closeSubs(); if (!was) li.classList.add("open"); });
  }
  document.addEventListener("click", function (e) { if (!e.target.closest(".has-sub")) closeSubs(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeSubs(); });
  document.getElementById("yr").textContent = new Date().getFullYear();
})();
