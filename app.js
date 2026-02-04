(() => {
  const $ = (q, el=document) => el.querySelector(q);
  const $$ = (q, el=document) => Array.from(el.querySelectorAll(q));

  // Footer year
  $("#year").textContent = new Date().getFullYear();

  // Chips -> fill search input
  const input = $("#q");
  $$(".chip").forEach(btn => {
    btn.addEventListener("click", () => {
      $$(".chip").forEach(b => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const tag = btn.dataset.chip;
      if (input) {
        input.value = tag + " ";
        input.focus();
      }
    });
  });

  // Demo search behavior
  $("#heroSearch").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = (input?.value || "").trim();
    if (!q) {
      alert("Напиши нещо за търсене 🙂");
      input?.focus();
      return;
    }
    alert("DEMO: Търсене за: " + q + "\n\n(Кодът после ще върже реалните филтри/страници.)");
  });

  // Newsletter demo
  $("#newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    alert("DEMO: Записахме те (симулация).");
    e.target.reset();
  });

  // Drawer (mobile menu)
  const drawer = $("#drawer");
  const openMenu = $("#openMenu");
  const closeEls = $$("[data-close]", drawer);

  const openDrawer = () => {
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };
  const closeDrawer = () => {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  openMenu?.addEventListener("click", openDrawer);
  closeEls.forEach(el => el.addEventListener("click", closeDrawer));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) closeDrawer();
  });

  // Open search button focuses the input
  $("#openSearch")?.addEventListener("click", () => input?.focus());
})();