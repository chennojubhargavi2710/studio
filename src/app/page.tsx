import { products, categories, petTypes } from '@/lib/data';
import type { Product } from '@/lib/types';
import { ProductCard } from '@/components/product-card';
import { Card } from '@/components/ui/card';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import { PawPrint } from 'lucide-react';

export default function Home({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const searchQuery =
    typeof searchParams.search === 'string' ? searchParams.search : undefined;
  const categoryQuery =
    typeof searchParams.category === 'string' ? searchParams.category : undefined;
  const petTypeQuery =
    typeof searchParams.petType === 'string' ? searchParams.petType : undefined;

  const filteredProducts = products.filter((product: Product) => {
    return (
      (!searchQuery ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (!categoryQuery || product.category === categoryQuery) &&
      (!petTypeQuery || product.petType === petTypeQuery)
    );
  });

  return (
    <div className="container mx-auto grid grid-cols-1 gap-8 px-4 py-8 md:grid-cols-4 md:px-6">
      <aside className="md:col-span-1">
        <Card className="p-6">
          <h2 className="mb-4 text-lg font-headline font-semibold">Filters</h2>
          <div className="space-y-6">
            <div>
              <h3 className="mb-2 font-semibold">Pet Type</h3>
              <ul className="space-y-1">
                <li>
                  <Link
                    href="/"
                    className={`text-sm hover:text-primary ${!petTypeQuery ? 'font-bold text-primary' : ''}`}
                  >
                    All Pets
                  </Link>
                </li>
                {petTypes.map((pet) => (
                  <li key={pet}>
                    <Link
                      href={`/?petType=${pet}`}
                      className={`text-sm hover:text-primary ${petTypeQuery === pet ? 'font-bold text-primary' : ''}`}
                    >
                      {pet}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Separator />
            <div>
              <h3 className="mb-2 font-semibold">Category</h3>
              <ul className="space-y-1">
                <li>
                  <Link
                    href="/"
                    className={`text-sm hover:text-primary ${!categoryQuery ? 'font-bold text-primary' : ''}`}
                  >
                    All Categories
                  </Link>
                </li>
                {categories.map((cat) => (
                  <li key={cat}>
                    <Link
                      href={`/?category=${cat}`}
                      className={`text-sm hover:text-primary ${categoryQuery === cat ? 'font-bold text-primary' : ''}`}
                    >
                      {cat}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Card>
      </aside>
      <section className="md:col-span-3">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted bg-card p-12 text-center">
            <PawPrint className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold font-headline">No Products Found</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Try adjusting your search or filters.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
