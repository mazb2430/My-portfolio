// Navbar, mobile menu, scroll reveal and active-link behaviour from the original site.
export function initPageInteractions(): () => void {
  const cleanups: Array<() => void> = [];

  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const iconOpen = document.getElementById("icon-open");
  const iconClose = document.getElementById("icon-close");
  const setMenu = (open: boolean) => {
    mobileMenu?.classList.toggle("hidden", !open);
    iconOpen?.classList.toggle("hidden", open);
    iconClose?.classList.toggle("hidden", !open);
    menuBtn?.setAttribute("aria-expanded", String(open));
  };
  const onMenu = () => setMenu(mobileMenu?.classList.contains("hidden") ?? false);
  menuBtn?.addEventListener("click", onMenu);
  cleanups.push(() => menuBtn?.removeEventListener("click", onMenu));
  const closeMenu = () => setMenu(false);
  document.querySelectorAll<HTMLAnchorElement>(".mobile-link").forEach((link) => {
    link.addEventListener("click", closeMenu);
    cleanups.push(() => link.removeEventListener("click", closeMenu));
  });

  const revealEls = document.querySelectorAll<HTMLElement>(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    revealEls.forEach((el) => observer.observe(el));
    cleanups.push(() => observer.disconnect());
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  const sections = ["expertise", "experience", "projects", "about", "contact"]
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => el !== null);
  const navLinks = document.querySelectorAll<HTMLAnchorElement>("header .nav-link");
  const highlightNav = () => {
    let currentId = "";
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= 120) currentId = section.id;
    }
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom && sections.length) currentId = sections[sections.length - 1].id;
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("text-cyan-300", isActive);
      link.classList.toggle("text-slate-400", !isActive);
    });
  };
  window.addEventListener("scroll", highlightNav, { passive: true });
  cleanups.push(() => window.removeEventListener("scroll", highlightNav));
  highlightNav();

  return () => cleanups.forEach((fn) => fn());
}
