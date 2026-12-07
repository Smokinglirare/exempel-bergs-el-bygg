(() => {
  const nav = document.querySelector(".nav");
  const toggle = document.querySelector(".nav__toggle");
  const menu = document.querySelector("#nav-menu");

  if (nav && toggle && menu) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const revealTargets = document.querySelectorAll(
    ".section h2, .section .lead, .service-link, .review, .trust, .service-block, .ref-item, .about-split, .offer-form, .contact-aside, .rot-band .section__wrap"
  );

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealTargets.forEach((el) => el.classList.add("reveal"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealTargets.forEach((el) => observer.observe(el));
  }

  const form = document.querySelector("#offer-form");
  if (!form) return;

  const fileInput = form.querySelector("#photos");
  const preview = form.querySelector("#photo-preview");
  const success = document.querySelector("#form-success");

  const renderPreviews = (files) => {
    if (!preview) return;
    preview.innerHTML = "";
    [...files].slice(0, 6).forEach((file) => {
      if (!file.type.startsWith("image/")) return;
      const li = document.createElement("li");
      const img = document.createElement("img");
      img.alt = file.name;
      img.src = URL.createObjectURL(file);
      li.appendChild(img);
      preview.appendChild(li);
    });
  };

  fileInput?.addEventListener("change", () => {
    renderPreviews(fileInput.files || []);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    form.hidden = true;
    if (success) {
      success.classList.add("is-visible");
      success.focus?.();
    }
  });
})();
