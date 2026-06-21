/* مكتب الأزوري للعقار · main.js (vanilla, guarded) */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Preloader (always resolves) ---------- */
  function hidePreloader() {
    var pl = document.getElementById("preloader");
    if (!pl) return;
    pl.classList.add("hidden");
    setTimeout(function () { pl.style.display = "none"; }, 520);
  }
  window.addEventListener("load", hidePreloader);
  setTimeout(hidePreloader, 1200); // safety fallback

  document.addEventListener("DOMContentLoaded", function () {
    /* ---------- Year ---------- */
    var y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();

    /* ---------- Header scrolled state ---------- */
    var header = document.getElementById("siteHeader");
    function onScroll() {
      if (header) header.classList.toggle("scrolled", window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    /* ---------- Mobile menu ---------- */
    var burger = document.getElementById("burger");
    var menu = document.getElementById("mobileMenu");
    var mmClose = document.getElementById("mmClose");

    function openMenu() {
      if (!menu) return;
      menu.hidden = false;
      requestAnimationFrame(function () { menu.classList.add("open"); });
      if (burger) burger.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    }
    function closeMenu() {
      if (!menu) return;
      menu.classList.remove("open");
      if (burger) burger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      setTimeout(function () { menu.hidden = true; }, 360);
    }
    if (burger) burger.addEventListener("click", openMenu);
    if (mmClose) mmClose.addEventListener("click", closeMenu);
    if (menu) {
      menu.querySelectorAll(".mm-nav a").forEach(function (a) {
        a.addEventListener("click", closeMenu);
      });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu && menu.classList.contains("open")) closeMenu();
    });

    /* ---------- Scroll reveal ---------- */
    var revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && !reduce) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add("in"); }); // fallback: show all
    }

    /* ---------- Blueprint draw (set dash lengths, trigger when visible) ---------- */
    var bp = document.querySelector(".blueprint");
    if (bp) {
      bp.querySelectorAll(".bp-line").forEach(function (p) {
        var len = 600;
        try { len = Math.ceil(p.getTotalLength()) + 4; } catch (e) {}
        p.style.setProperty("--len", len);
      });
      var frame = document.querySelector(".blueprint-frame");
      if (reduce) {
        if (frame) frame.classList.add("is-drawn");
      } else if ("IntersectionObserver" in window && frame) {
        var bio = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) { frame.classList.add("is-drawn"); bio.disconnect(); }
          });
        }, { threshold: 0.3 });
        bio.observe(frame);
      } else if (frame) {
        frame.classList.add("is-drawn");
      }
    }

    /* ---------- Count-up stats ---------- */
    function countUp(el) {
      var target = parseFloat(el.getAttribute("data-count")) || 0;
      var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
      var suffix = el.getAttribute("data-suffix") || "";
      if (reduce) { el.textContent = target.toFixed(decimals) + suffix; return; }
      var start = null, dur = 1200;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(decimals) + suffix;
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target.toFixed(decimals) + suffix;
      }
      requestAnimationFrame(step);
    }
    var stats = document.querySelectorAll(".stat-num");
    if (stats.length) {
      if ("IntersectionObserver" in window) {
        var sio = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) { countUp(en.target); sio.unobserve(en.target); }
          });
        }, { threshold: 0.6 });
        stats.forEach(function (s) { sio.observe(s); });
      } else {
        stats.forEach(countUp);
      }
    }

    /* ---------- Magnetic buttons + hero parallax ---------- */
    if (fine && !reduce) {
      document.querySelectorAll(".magnetic").forEach(function (btn) {
        btn.addEventListener("pointermove", function (e) {
          var r = btn.getBoundingClientRect();
          var mx = (e.clientX - r.left - r.width / 2) * 0.18;
          var my = (e.clientY - r.top - r.height / 2) * 0.22;
          btn.style.transform = "translate(" + mx + "px," + my + "px)";
        });
        btn.addEventListener("pointerleave", function () { btn.style.transform = ""; });
      });

      var art = document.querySelector(".hero-art");
      if (art) {
        document.querySelector(".hero").addEventListener("pointermove", function (e) {
          var cx = window.innerWidth / 2, cy = window.innerHeight / 2;
          var dx = (e.clientX - cx) / cx * 10;
          var dy = (e.clientY - cy) / cy * 10;
          art.style.transform = "translate(" + (-dx) + "px," + (-dy) + "px)";
        });
      }
    }

    /* ---------- Lead form -> WhatsApp + localStorage + toast ---------- */
    var form = document.getElementById("leadForm");
    var toast = document.getElementById("toast");

    function showToast(msg) {
      if (!toast) return;
      toast.textContent = msg;
      toast.classList.add("show");
      setTimeout(function () { toast.classList.remove("show"); }, 4000);
    }
    function setError(id, msg) {
      var field = document.getElementById(id);
      if (!field) return;
      var wrap = field.closest(".field");
      var err = document.querySelector('.err[data-for="' + id + '"]');
      if (wrap) wrap.classList.toggle("invalid", !!msg);
      if (err) err.textContent = msg || "";
    }

    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var name = form.name.value.trim();
        var phone = form.phone.value.trim();
        var ok = true;

        if (name.length < 2) { setError("f-name", "فضلًا اكتب اسمك"); ok = false; } else setError("f-name", "");
        var digits = phone.replace(/\D/g, "");
        if (digits.length < 9) { setError("f-phone", "رقم جوال غير صحيح"); ok = false; } else setError("f-phone", "");

        if (!ok) {
          var firstInvalid = form.querySelector(".field.invalid input");
          if (firstInvalid) firstInvalid.focus();
          return;
        }

        var purpose = form.purpose.value;
        var ptype = form.ptype.value;
        var msg = form.msg.value.trim();

        var lead = { name: name, phone: phone, purpose: purpose, ptype: ptype, msg: msg, at: new Date().toISOString() };
        try {
          var store = JSON.parse(localStorage.getItem("alazwari_leads") || "[]");
          store.push(lead);
          localStorage.setItem("alazwari_leads", JSON.stringify(store));
        } catch (err) {}

        var text =
          "السلام عليكم، أرغب بالتواصل مع مكتب الأزوري للعقار.\n" +
          "الاسم: " + name + "\n" +
          "الجوال: " + phone + "\n" +
          "نوع الطلب: " + purpose + "\n" +
          "نوع العقار: " + ptype +
          (msg ? "\nتفاصيل: " + msg : "");

        var url = "https://wa.me/966555905886?text=" + encodeURIComponent(text);
        showToast("تم الإرسال، نفتح لك واتساب الآن");
        form.reset();
        setTimeout(function () { window.open(url, "_blank", "noopener"); }, 700);
      });
    }
  });
})();
