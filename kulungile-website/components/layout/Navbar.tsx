"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  HiChevronDown,
  HiOutlineBars3,
  HiOutlineMapPin,
  HiOutlineQuestionMarkCircle,
  HiOutlineUserCircle,
  HiOutlineXMark,
} from "react-icons/hi2";
import { bookHref, navItems } from "@/lib/navigation";
import logo from "../../public/logo.jpg"

const utilityLinks = [
  { label: "My Account", href: "/account", Icon: HiOutlineUserCircle },
  { label: "Help and FAQ", href: "/faq", Icon: HiOutlineQuestionMarkCircle },
  { label: "Our location", href: "/location", Icon: HiOutlineMapPin },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const closeRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => desktop.matches && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    desktop.addEventListener("change", onResize);
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      desktop.removeEventListener("change", onResize);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const linkClass = (href: string) =>
    `rounded-lg px-3 py-2 text-[15px] font-semibold transition-colors hover:bg-mist ${
      isActive(href) ? "text-leaf" : "text-forest"
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-mist bg-white">
        <div className="flex h-20 items-center justify-between gap-2 px-4 lg:px-8">
          <Link href="/" aria-label="Kulungile Dietitians home" className="shrink-0 lg:flex-1">
            <Image
              src={logo}
              alt=""
              width={64}
              height={64}
              priority
              className="size-14 rounded-full lg:size-16"
            />
          </Link>

          {/* Large screens: centre menu */}
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) =>
              item.children ? (
                <div key={item.href} className="group relative">
                  <Link href={item.href} className={`flex items-center gap-1 ${linkClass(item.href)}`}>
                    {item.label}
                    <HiChevronDown aria-hidden className="size-4" />
                  </Link>
                  <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="w-60 rounded-xl border border-mist bg-white p-2 shadow-lg">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link href={child.href} className={`block ${linkClass(child.href)}`}>
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <Link key={item.href} href={item.href} className={linkClass(item.href)}>
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center justify-end gap-1 lg:flex-1">
            <Link href="/resources" className={`lg:hidden ${linkClass("/resources")}`}>
              Resources
            </Link>

            {utilityLinks.map(({ label, href, Icon }) => (
              <Link
                key={href}
                href={href}
                aria-label={label}
                title={label}
                className="hidden rounded-lg p-2 hover:bg-mist lg:block"
              >
                <Icon aria-hidden className="size-6" />
              </Link>
            ))}

            <Link
              href={bookHref}
              className="whitespace-nowrap rounded-full bg-forest px-4 py-2 text-sm font-semibold text-white hover:bg-leaf lg:ml-2 lg:px-5 lg:py-2.5"
            >
              Book<span className="hidden xl:inline"> Now</span>
            </Link>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="rounded-lg p-2 hover:bg-mist lg:hidden"
            >
              <HiOutlineBars3 aria-hidden className="size-7" />
            </button>
          </div>
        </div>
      </header>

      {/* Small screens: dimmed background and slide-in panel */}
      <div
        onClick={close}
        aria-hidden
        className={`fixed inset-0 z-50 bg-black/40 transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-y-0 right-0 z-50 flex w-3/4 flex-col overflow-y-auto bg-white p-5 shadow-2xl transition-all duration-300 lg:hidden ${
          open ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={close}
          aria-label="Close menu"
          className="self-end rounded-lg p-2 hover:bg-mist"
        >
          <HiOutlineXMark aria-hidden className="size-7" />
        </button>

        <nav aria-label="Mobile" className="mt-4 flex flex-col">
          {navItems.map((item) => (
            <div key={item.href} className="border-b border-mist py-2">
              <Link href={item.href} onClick={close} className={`block text-lg! ${linkClass(item.href)}`}>
                {item.label}
              </Link>
              {item.children?.map((child) => (
                <Link key={child.href} href={child.href} onClick={close} className={`ml-4 block ${linkClass(child.href)}`}>
                  {child.label}
                </Link>
              ))}
            </div>
          ))}

          <div className="pt-4">
            {utilityLinks.map(({ label, href, Icon }) => (
              <Link key={href} href={href} onClick={close} className={`flex items-center gap-3 ${linkClass(href)}`}>
                <Icon aria-hidden className="size-6" />
                {label}
              </Link>
            ))}
          </div>
        </nav>
      </aside>
    </>
  );
}