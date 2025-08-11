"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Create Layanan", href: "/dashboard/create" },
    { name: "Profil", href: "/dashboard/profile" },
  ];

  return (
    <aside className="w-64 bg-gray-800 text-gray-100 min-h-screen p-6 flex flex-col">
      <h2 className="text-xl font-bold mb-8 text-center">E-Konseling</h2>
      <nav className="flex flex-col gap-4">
        {navItems.map(({ name, href }) => (
          <Link
            key={href}
            href={href}
            className={`block px-4 py-2 rounded hover:bg-gray-700 transition-colors ${
              pathname === href ? "bg-gray-700 font-semibold" : ""
            }`}
          >
            {name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
