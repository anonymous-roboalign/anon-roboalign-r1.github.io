/* ================================================================
 * RoboAlign-R1 project page — minimal vanilla JS
 * ================================================================ */

(function () {
  "use strict";

  // -------- Tabs --------
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  function activateTab(id) {
    tabBtns.forEach(b => {
      const match = b.getAttribute("data-tab") === id;
      b.classList.toggle("active", match);
      b.setAttribute("aria-selected", match ? "true" : "false");
    });
    tabPanels.forEach(p => {
      p.classList.toggle("active", p.id === id);
    });
  }

  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-tab");
      if (id) activateTab(id);
    });
  });

  // -------- SWR animated viewer: episode tab switching (MP4 video) --------
  const swrTabs = document.querySelectorAll(".swr-tab");
  const swrVideo = document.getElementById("swrVideo");
  const swrLoading = document.getElementById("swrLoading");

  if (swrTabs.length && swrVideo) {
    let currentSrc = swrVideo.querySelector("source")?.getAttribute("src") || "";

    swrTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-src");
        if (!target || target === currentSrc) return;

        // Update tab active state
        swrTabs.forEach(t => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", active ? "true" : "false");
        });

        // Show loading overlay + dim current video
        if (swrLoading) swrLoading.classList.add("show");
        swrVideo.classList.add("loading");

        const altIdx = Array.from(swrTabs).indexOf(tab) + 1;
        swrVideo.setAttribute("aria-label", `SWR vs AR vs GT — Episode ${altIdx}`);

        // Swap source and force reload
        const sourceEl = swrVideo.querySelector("source");
        if (sourceEl) sourceEl.setAttribute("src", target);
        swrVideo.setAttribute("src", target); // fallback for direct src

        const hideLoading = () => {
          swrVideo.classList.remove("loading");
          if (swrLoading) swrLoading.classList.remove("show");
          swrVideo.removeEventListener("canplay", hideLoading);
          swrVideo.removeEventListener("loadeddata", hideLoading);
        };
        swrVideo.addEventListener("canplay", hideLoading);
        swrVideo.addEventListener("loadeddata", hideLoading);

        swrVideo.load();
        const playPromise = swrVideo.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => { /* autoplay may be blocked; ignore */ });
        }

        currentSrc = target;

        // Safety net: hide loader after 6s no matter what
        setTimeout(() => {
          swrVideo.classList.remove("loading");
          if (swrLoading) swrLoading.classList.remove("show");
        }, 6000);
      });
    });
  }

  // -------- Copy BibTeX --------
  const copyBtn = document.getElementById("copyBibBtn");
  const bibContent = document.getElementById("bibtex-content");
  if (copyBtn && bibContent) {
    copyBtn.addEventListener("click", async () => {
      const text = bibContent.innerText;
      try {
        await navigator.clipboard.writeText(text);
      } catch (err) {
        // fallback
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (e) { /* noop */ }
        document.body.removeChild(ta);
      }
      copyBtn.classList.add("copied");
      const label = copyBtn.querySelector("span");
      const oldText = label ? label.textContent : "";
      if (label) label.textContent = "Copied!";
      setTimeout(() => {
        copyBtn.classList.remove("copied");
        if (label) label.textContent = oldText || "Copy";
      }, 1600);
    });
  }

  // -------- Navbar shadow on scroll (subtle) --------
  const nav = document.querySelector(".navbar");
  if (nav) {
    const update = () => {
      if (window.scrollY > 8) {
        nav.style.boxShadow = "0 1px 10px rgba(14,22,38,0.08)";
      } else {
        nav.style.boxShadow = "none";
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  // -------- Highlight nav link by section in view --------
  const navAnchors = document.querySelectorAll(".nav-links a");
  const sections = Array.from(navAnchors)
    .map(a => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navAnchors.forEach(a => {
            const match = a.getAttribute("href") === `#${id}`;
            a.style.color = match ? "var(--c-brand)" : "";
            a.style.background = match ? "var(--c-brand-soft)" : "";
          });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach(s => obs.observe(s));
  }
})();
