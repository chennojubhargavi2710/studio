'use client';

import Link from 'next/link';
import { PawPrintIcon } from '@/components/icons';
import { CartSheet } from '@/components/cart-sheet';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import type { FormEvent } from 'react';

export function Header() {
  const router = useRouter();

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const searchQuery = formData.get('search') as string;
    router.push(`/?search=${encodeURIComponent(searchQuery)}`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <PawPrintIcon className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline sm:inline-block">
              PetPal Emporium
            </span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <form
            onSubmit={handleSearch}
            className="w-full max-w-sm flex items-center"
          >
            <Input
              name="search"
              type="search"
              placeholder="Search products..."
              className="h-9"
            />
            <Button type="submit" variant="ghost" size="icon" className="ml-2">
              <Search className="h-4 w-4" />
            </Button>
          </form>
          <div className="flex items-center">
            <CartSheet />
          </div>
        </div>
      </div>
    </header>
  );
}
