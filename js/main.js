/* ==========================================================================
   Blooms & Bakes — site behaviour
   ========================================================================== */
(function () {
  "use strict";

  /* Marks the document as JS-capable so reveal animations only hide
     content when this script has actually run. */
  document.documentElement.classList.add("js");

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  /* ------------------------------------------------------ mobile nav */
  function initNav() {
    const toggle = $(".nav-toggle");
    const nav = $(".nav");
    if (!toggle || !nav) return;

    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
      document.body.style.overflow = open ? "hidden" : "";
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };

    toggle.addEventListener("click", () =>
      setOpen(toggle.getAttribute("aria-expanded") !== "true")
    );

    $$(".nav__link", nav).forEach((link) =>
      link.addEventListener("click", () => setOpen(false))
    );

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 940) setOpen(false);
    });
  }

  /* -------------------------------------------------- active nav link */
  function initActiveNav() {
    const page = document.body.dataset.page;
    if (!page) return;
    $$(".nav__link").forEach((link) => {
      if (link.dataset.nav === page) link.classList.add("is-active");
    });
  }

  /* --------------------------------------------- sticky header + top */
  function initHeader() {
    const header = $(".site-header");
    const backTop = $(".back-top");
    const onScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle("is-stuck", y > 10);
      if (backTop) backTop.classList.toggle("is-visible", y > 620);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backTop) {
      backTop.addEventListener("click", () =>
        window.scrollTo({ top: 0, behavior: "smooth" })
      );
    }
  }

  /* --------------------------------------------------------- reveals */
  function initReveal() {
    const items = $$(".reveal");
    if (!items.length) return;

    /* If anything below fails, show everything rather than hide content. */
    const showAll = () => items.forEach((el) => el.classList.add("is-in"));

    try {
      if (!("IntersectionObserver" in window)) {
        showAll();
        return;
      }

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
      );

      items.forEach((el, i) => {
        el.style.transitionDelay = (i % 4) * 90 + "ms";
        io.observe(el);
      });
    } catch (err) {
      showAll();
    }
  }

  /* ------------------------------------------------------------- FAQ */
  function initFaq() {
    $$(".faq__item").forEach((item) => {
      const btn = $(".faq__q", item);
      const panel = $(".faq__a", item);
      if (!btn || !panel) return;

      btn.addEventListener("click", () => {
        const open = item.classList.contains("is-open");

        $$(".faq__item.is-open").forEach((other) => {
          if (other !== item) {
            other.classList.remove("is-open");
            $(".faq__q", other).setAttribute("aria-expanded", "false");
            $(".faq__a", other).style.maxHeight = null;
          }
        });

        item.classList.toggle("is-open", !open);
        btn.setAttribute("aria-expanded", String(!open));
        panel.style.maxHeight = open ? null : panel.scrollHeight + "px";
      });
    });
  }

  /* --------------------------------------------------- contact form */
  function initForms() {
    $$("form[data-validate]").forEach((form) => {
      const status = $(".form__status", form);

      const validateField = (input) => {
        const field = input.closest(".field");
        if (!field) return true;

        let ok = input.value.trim() !== "";
        if (ok && input.type === "email") {
          ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
        }
        if (ok && input.type === "tel") {
          ok = input.value.replace(/\D/g, "").length >= 7;
        }

        field.classList.toggle("is-error", !ok);
        return ok;
      };

      $$("input, select, textarea", form).forEach((input) => {
        input.addEventListener("blur", () => validateField(input));
        input.addEventListener("input", () => {
          if (input.closest(".field").classList.contains("is-error")) {
            validateField(input);
          }
        });
      });

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const fields = $$("input, select, textarea", form);
        const valid = fields.map(validateField).every(Boolean);

        if (!valid) {
          const firstError = $(".field.is-error input, .field.is-error select, .field.is-error textarea", form);
          if (firstError) firstError.focus();
          if (status) {
            status.textContent = "Please complete the highlighted fields and try again.";
            status.classList.add("is-visible");
          }
          return;
        }

        if (status) {
          status.textContent =
            "Thank you — your request has been received. Our team will be in touch within one business day. (Demo form: no data has been sent anywhere.)";
          status.classList.add("is-visible");
        }
        form.reset();
        $$(".field", form).forEach((f) => f.classList.remove("is-error"));
      });
    });

    /* newsletter — inline confirmation, no page reload */
    $$(".newsletter").forEach((wrap) => {
      const input = $("input", wrap);
      const btn = $("button", wrap);
      if (!input || !btn) return;

      wrap.addEventListener("submit", (e) => {
        e.preventDefault();
        const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
        const note = $(".footer__note", wrap.parentElement);
        if (!ok) {
          input.focus();
          input.style.borderColor = "#e79aa4";
          if (note) note.textContent = "Please enter a valid email address.";
          return;
        }
        input.style.borderColor = "";
        input.value = "";
        if (note) {
          note.textContent = "You're on the list — seasonal news and offers on the way.";
        }
      });
    });
  }

  /* ------------------------------------------------------ current year */
  function initYear() {
    $$("[data-year]").forEach((el) => {
      el.textContent = new Date().getFullYear();
    });
  }

  /* ------------------------------------------------------------- boot */
  const boot = () => {
    /* Each feature is guarded so one failure can't take down the rest. */
    [
      initNav,
      initActiveNav,
      initHeader,
      initReveal,
      initFaq,
      initForms,
      initYear,
    ].forEach((fn) => {
      try {
        fn();
      } catch (err) {
        if (window.console) console.warn("Blooms & Bakes:", fn.name, err);
      }
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
