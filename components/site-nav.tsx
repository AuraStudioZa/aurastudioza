"use client";

import { useEffect, useId, useState } from "react";

type NavLink = {
  href: string;
  label: string;
};

type SiteNavProps = {
  links: readonly NavLink[];
};

export function SiteNav({ links }: SiteNavProps) {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    function onResize() {
      if (window.matchMedia("(min-width: 1120px)").matches) {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <nav aria-label="Main navigation" className={open ? "site-nav is-open" : "site-nav"}>
      <button
        type="button"
        className="nav-menu-toggle"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="nav-menu-toggle-bars" aria-hidden="true" />
      </button>
      <ul className="nav-links" id={menuId}>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
