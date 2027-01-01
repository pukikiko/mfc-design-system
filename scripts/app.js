(() => {
  "use strict";

  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Theme ------------------------------------------------------------------ */
  const themeToggle = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function setTheme(theme, persist = true) {
    root.setAttribute("data-theme", theme);
    if (themeLabel) themeLabel.textContent = theme === "ink" ? "Ink" : "Paper";
    if (themeToggle) {
      const visible = theme === "ink" ? "Ink" : "Paper";
      const next = theme === "ink" ? "Paper" : "Ink";
      themeToggle.setAttribute("aria-label", `Theme: ${visible}. Switch to ${next} theme. Shortcut: T.`);
    }
    if (themeMeta) themeMeta.setAttribute("content", theme === "ink" ? "#0C0A09" : "#F4EDE9");
    if (persist) {
      try {
        localStorage.setItem("mfc-theme", theme);
      } catch (e) {}
    }
  }

  setTheme(root.getAttribute("data-theme") === "paper" ? "paper" : "ink", false);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      setTheme(root.getAttribute("data-theme") === "ink" ? "paper" : "ink");
    });
  }

  function isTextEntry(target) {
    return target instanceof Element && target.closest("input, textarea, select, [contenteditable='true']");
  }

  document.addEventListener("keydown", (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key !== "t" && event.key !== "T") return;
    if (isTextEntry(event.target) || !themeToggle) return;
    setTheme(root.getAttribute("data-theme") === "ink" ? "paper" : "ink");
  });

  /* Mobile navigation ------------------------------------------------------ */
  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");
  const header = document.getElementById("site-header");

  function closeMenu() {
    if (!siteNav || !menuToggle) return;
    siteNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  }

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const open = !siteNav.classList.contains("is-open");
      siteNav.classList.toggle("is-open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    siteNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

    document.addEventListener("click", (event) => {
      if (!siteNav.classList.contains("is-open")) return;
      if (header && !header.contains(event.target)) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        closeMenu();
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1040) closeMenu();
    });
  }

  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Scroll spy ------------------------------------------------------------- */
  const navLinks = Array.from(document.querySelectorAll(".site-nav .nav-link"));
  const spyTargets = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);
  const adoptSection = document.getElementById("adopt");
  if (adoptSection) spyTargets.push(adoptSection);

  if ("IntersectionObserver" in window && spyTargets.length) {
    const setActive = (id) => {
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
      });
    };

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-38% 0px -55% 0px", threshold: 0 }
    );
    spyTargets.forEach((section) => spy.observe(section));

    window.addEventListener("scroll", () => {
      if (window.scrollY < 120) setActive("");
    }, { passive: true });
  }

  /* Reveal on scroll ------------------------------------------------------- */
  const revealItems = Array.from(document.querySelectorAll(".reveal"));
  if (!("IntersectionObserver" in window) || reduceMotion) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const revealer = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
    );
    revealItems.forEach((item) => revealer.observe(item));
  }

  /* Count-up figures ------------------------------------------------------- */
  const metricValues = Array.from(document.querySelectorAll(".metric-value"));
  if (!reduceMotion && metricValues.length && "IntersectionObserver" in window) {
    const counters = metricValues
      .map((el) => {
        const match = el.textContent.trim().match(/^(\D*?)(\d+(?:\.\d+)?)(.*)$/);
        if (!match) return null;
        const [, prefix, number, suffix] = match;
        const decimals = (number.split(".")[1] || "").length;
        const padded = /^0\d/.test(number);
        const target = parseFloat(number);
        const format = (value) =>
          `${prefix}${padded ? String(Math.round(value)).padStart(number.length, "0") : value.toFixed(decimals)}${suffix}`;
        return { el, target, format };
      })
      .filter(Boolean);

    if (counters.length) {
      const runCounter = (counter) => {
        const duration = 900;
        const startTime = performance.now();
        const step = (now) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          counter.el.textContent = progress < 1
            ? counter.format(counter.target * eased)
            : counter.format(counter.target);
          if (progress < 1) window.requestAnimationFrame(step);
        };
        window.requestAnimationFrame(step);
      };

      const counterObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const counter = counters.find((item) => item.el === entry.target);
            if (counter) runCounter(counter);
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.01 }
      );
      counters.forEach((counter) => counterObserver.observe(counter.el));
    }
  }

  /* Toasts ----------------------------------------------------------------- */
  const toastRegion = document.getElementById("toast-region");

  function toast(message, tone = "accent") {
    if (!toastRegion) return;
    const el = document.createElement("div");
    el.className = `toast${tone === "success" ? " toast--success" : ""}`;
    const mark = document.createElement("span");
    mark.className = "toast-mark";
    mark.setAttribute("aria-hidden", "true");
    const p = document.createElement("p");
    p.textContent = message;
    el.append(mark, p);
    toastRegion.append(el);

    while (toastRegion.children.length > 3) {
      toastRegion.firstElementChild.remove();
    }

    window.setTimeout(() => {
      el.classList.add("is-leaving");
      window.setTimeout(() => el.remove(), 240);
    }, 3000);
  }

  /* Clipboard -------------------------------------------------------------- */
  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) {}

    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "-1000px";
      area.style.opacity = "0";
      document.body.append(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    } catch (e) {
      return false;
    }
  }

  document.addEventListener("click", async (event) => {
    const trigger = event.target.closest("[data-copy]");
    if (!trigger) return;

    const value = trigger.getAttribute("data-copy");
    const ok = await copyText(value);
    if (!ok) {
      toast("Clipboard is blocked in this browser. Select the value and copy manually.");
      return;
    }

    const swatch = trigger.closest(".swatch");
    if (swatch) {
      swatch.classList.add("is-copied");
      window.setTimeout(() => swatch.classList.remove("is-copied"), 1500);
    }
    toast(`Copied ${value} to clipboard.`, "success");
  });

  /* Copy CSS recipe -------------------------------------------------------- */
  document.querySelectorAll("[data-copy-target]").forEach((button) => {
    button.addEventListener("click", async () => {
      const target = document.querySelector(button.getAttribute("data-copy-target"));
      if (!target) return;
      const ok = await copyText(target.innerText.replace(/\n\s*\n/g, "\n"));
      if (!ok) {
        toast("Clipboard is blocked in this browser.");
        return;
      }
      const label = button.querySelector("span");
      button.classList.add("is-copied");
      if (label) label.textContent = "Copied";
      window.setTimeout(() => {
        button.classList.remove("is-copied");
        if (label) label.textContent = "Copy";
      }, 1700);
      toast("Glass recipe copied to clipboard.", "success");
    });
  });

  /* Copy tokens.json ------------------------------------------------------- */
  const tokensButton = document.getElementById("copy-tokens-json");
  const tokensData = document.getElementById("tokens-data");
  if (tokensButton && tokensData) {
    tokensButton.addEventListener("click", async () => {
      let formatted = tokensData.textContent.trim();
      try {
        formatted = JSON.stringify(JSON.parse(formatted), null, 2);
      } catch (e) {}
      const ok = await copyText(formatted);
      if (!ok) {
        toast("Clipboard is blocked in this browser. Download tokens.json instead.");
        return;
      }
      const label = tokensButton.querySelector("span");
      if (label) label.textContent = "Copied tokens.json";
      window.setTimeout(() => {
        if (label) label.textContent = "Copy tokens.json";
      }, 2000);
      toast("tokens.json copied to clipboard.", "success");
    });
  }

  /* Toast buttons ---------------------------------------------------------- */
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-toast]");
    if (!trigger || trigger.disabled) return;
    toast(trigger.getAttribute("data-toast"));
  });

  /* Typing specimen -------------------------------------------------------- */
  const typeLabText = document.getElementById("type-lab-text");
  const typeButtons = Array.from(document.querySelectorAll("[data-type-mode]"));
  const typeMetaA = document.getElementById("type-lab-meta-a");
  const typeMetaB = document.getElementById("type-lab-meta-b");

  const typeModes = {
    display: {
      sample: "Warm light, hard edges.",
      active: "is-display",
      metaA: "Instrument Serif Italic",
      metaB: "Headings H1–H6"
    },
    body: {
      sample: "Good interfaces explain themselves: short sentences, clear labels and a measure that never runs past 68 characters.",
      active: "is-body",
      metaA: "IBM Plex Mono Regular",
      metaB: "Paragraphs, labels and UI copy"
    }
  };

  if (typeLabText && typeButtons.length) {
    let currentMode = "display";
    let edited = false;

    typeButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const mode = button.getAttribute("data-type-mode");
        if (!typeModes[mode] || mode === currentMode) return;
        currentMode = mode;
        const config = typeModes[mode];

        typeButtons.forEach((btn) => {
          const active = btn === button;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-pressed", String(active));
        });

        typeLabText.classList.remove("is-display", "is-body");
        typeLabText.classList.add(config.active);
        if (!edited) typeLabText.textContent = config.sample;

        if (typeMetaA) typeMetaA.textContent = config.metaA;
        if (typeMetaB) typeMetaB.textContent = config.metaB;
      });
    });

    typeLabText.addEventListener("input", () => {
      const text = typeLabText.textContent;
      edited = text.trim() !== "" && text !== typeModes[currentMode].sample;
      if (text.trim() === "") edited = false;
    });

    typeLabText.addEventListener("blur", () => {
      if (typeLabText.textContent.trim() === "") {
        typeLabText.textContent = typeModes[currentMode].sample;
        edited = false;
      }
    });

    typeLabText.addEventListener("paste", (event) => {
      event.preventDefault();
      const text = (event.clipboardData || window.clipboardData).getData("text/plain");
      document.execCommand("insertText", false, text);
    });
  }

  /* Tabs ------------------------------------------------------------------- */
  document.querySelectorAll("[data-tabs]").forEach((tabsRoot) => {
    const tabs = Array.from(tabsRoot.querySelectorAll('[role="tab"]'));
    const panels = Array.from(tabsRoot.querySelectorAll('[role="tabpanel"]'));

    function activate(tab, focus = false) {
      tabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
        item.setAttribute("tabindex", active ? "0" : "-1");
      });
      panels.forEach((panel) => {
        panel.hidden = panel.id !== tab.getAttribute("aria-controls");
      });
      if (focus) tab.focus();
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activate(tab));
      tab.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = tabs.length - 1;
        if (nextIndex === null) return;
        event.preventDefault();
        activate(tabs[nextIndex], true);
      });
    });
  });

  /* Horizontally scrollable tables ---------------------------------------- */
  function syncTableScrollers() {
    document.querySelectorAll(".table-scroll").forEach((wrap) => {
      const scrollable = wrap.scrollWidth > wrap.clientWidth + 1;
      if (scrollable) {
        const card = wrap.closest(".panel, .dash-card");
        const heading = card ? card.querySelector("h3, h4") : null;
        wrap.setAttribute("tabindex", "0");
        wrap.setAttribute("role", "region");
        wrap.setAttribute("aria-label", `${heading ? heading.textContent.trim() : "Data table"}. Scroll horizontally to see every column.`);
      } else {
        wrap.removeAttribute("tabindex");
        wrap.removeAttribute("role");
        wrap.removeAttribute("aria-label");
      }
    });
  }

  syncTableScrollers();
  let resizeTimer;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(syncTableScrollers, 150);
  });

  /* Dashboard filter ------------------------------------------------------- */
  const dashFilter = document.getElementById("dash-filter");
  const dashRows = Array.from(document.querySelectorAll("[data-app-row]"));
  const dashEmptyRow = document.getElementById("dash-empty-row");
  const dashQuery = document.getElementById("dash-query");
  const dashCount = document.getElementById("dash-count");

  function filterApplications() {
    if (!dashFilter) return;
    const query = dashFilter.value.trim().toLowerCase();
    let visible = 0;
    dashRows.forEach((row) => {
      const match = !query || row.textContent.toLowerCase().includes(query);
      row.hidden = !match;
      if (match) visible += 1;
    });
    if (dashQuery) dashQuery.textContent = dashFilter.value.trim();
    if (dashEmptyRow) dashEmptyRow.hidden = visible !== 0;
    if (dashCount) dashCount.textContent = `${visible} shown`;
  }

  if (dashFilter && dashRows.length) {
    dashFilter.addEventListener("input", filterApplications);
    dashFilter.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (dashFilter.value) {
        dashFilter.value = "";
        filterApplications();
      } else {
        dashFilter.blur();
      }
    });

    const clearFilter = document.querySelector("[data-clear-filter]");
    if (clearFilter) {
      clearFilter.addEventListener("click", () => {
        dashFilter.value = "";
        filterApplications();
        dashFilter.focus();
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key !== "/" || event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      if (isTextEntry(event.target) || document.querySelector("dialog[open]")) return;
      event.preventDefault();
      dashFilter.focus();
      dashFilter.select();
    });

    filterApplications();
  }

  /* Demo form -------------------------------------------------------------- */
  const demoForm = document.getElementById("demo-form");
  if (demoForm) {
    demoForm.addEventListener("submit", (event) => {
      event.preventDefault();
      toast("Form looks good. Nothing was sent.", "success");
    });
  }

  /* Dialog ----------------------------------------------------------------- */
  const dialog = document.getElementById("demo-dialog");
  if (dialog && typeof dialog.showModal === "function") {
    document.querySelectorAll("[data-open-dialog]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const target = document.getElementById(trigger.getAttribute("data-open-dialog"));
        if (target) target.showModal();
      });
    });

    dialog.querySelectorAll("[data-close-dialog]").forEach((button) => {
      button.addEventListener("click", () => dialog.close());
    });

    const confirm = dialog.querySelector("[data-confirm-dialog]");
    if (confirm) {
      confirm.addEventListener("click", () => {
        dialog.close();
        toast("Release 1.2.0 published to four applications.", "success");
      });
    }

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  }
})();
