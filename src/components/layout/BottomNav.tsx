"use client";

import { usePathname, useRouter } from "next/navigation";
import { Home, Coffee, ClipboardList, User } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/",       label: "Home",   icon: Home         },
  { href: "/menu",   label: "Menu",   icon: Coffee       },
  { href: "/order",  label: "Order",  icon: ClipboardList },
  { href: "/account",label: "Account",icon: User         },
];

export default function BottomNav() {
  const pathname = usePathname();
  const router   = useRouter();

  return (
    <nav className="sticky bottom-0 z-50 bg-white shadow-bottom bottom-nav-safe">
      <div className="flex items-center justify-around h-16">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || (href !== "/" && pathname.startsWith(href));
          return (
            <button
              key={href}
              onClick={() => router.push(href)}
              className="flex flex-col items-center justify-center gap-1 flex-1 h-full relative active:scale-90 transition-transform"
              aria-label={label}
              aria-current={active ? "page" : undefined}
            >
              {active && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-brand-orange rounded-full"
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                />
              )}
              <Icon
                size={22}
                className={cn(
                  "transition-colors",
                  active ? "text-brand-orange" : "text-brand-muted"
                )}
                strokeWidth={active ? 2.5 : 2}
              />
              <span
                className={cn(
                  "text-[10px] font-medium transition-colors",
                  active ? "text-brand-orange font-semibold" : "text-brand-muted"
                )}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
