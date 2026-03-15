'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bot as BotIcon } from 'lucide-react';
import { navItems } from '@/lib/nav-items';
import { cn } from '@/lib/utils';

export default function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col w-64 border-r bg-card text-card-foreground">
      <div className="flex h-16 items-center border-b px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <BotIcon className="h-8 w-8 text-primary" />
          <h1 className="text-xl font-semibold whitespace-nowrap">QuantAxis AI</h1>
        </Link>
      </div>
      <nav className="flex-1 space-y-1 p-4 overflow-y-auto">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
              pathname === item.href && "bg-muted text-primary"
            )}
          >
            <item.icon className="h-5 w-5" />
            <span>{item.title}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
