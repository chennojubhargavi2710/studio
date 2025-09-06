import { products } from '@/lib/data';
import type { Product } from '@/lib/types';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ProductStars } from '@/components/product-stars';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { AddToCartButton } from '@/components/add-to-cart-button';
import { AIRecommendations } from '@/components/ai-recommendations';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-5xl px-4 py-8 md:px-6">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div>
          <Card className="overflow-hidden">
            <div className="relative aspect-square">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                data-ai-hint={product.dataAiHint}
              />
            </div>
          </Card>
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-bold font-headline">{product.name}</h1>
          <div className="flex items-center gap-2">
            <ProductStars rating={product.rating} />
            <span className="text-sm text-muted-foreground">
              ({product.reviews.length} reviews)
            </span>
          </div>
          <p className="text-muted-foreground">{product.description}</p>
          <div className="flex items-baseline gap-4">
            <span className="text-3xl font-bold">${product.price.toFixed(2)}</span>
          </div>
          <AddToCartButton product={product} />
        </div>
      </div>
      <div className="mt-12">
        <Separator />
      </div>
      <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-3">
        <div className="md:col-span-2">
            <h2 className="text-2xl font-bold font-headline mb-6">Customer Reviews</h2>
            {product.reviews.length > 0 ? (
                <div className="space-y-6">
                    {product.reviews.map((review, index) => (
                        <Card key={index}>
                            <CardHeader className="flex-row items-center gap-4">
                                <Avatar>
                                    <AvatarImage src={`https://i.pravatar.cc/40?u=${review.user}`} />
                                    <AvatarFallback>{review.user.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <CardTitle className="text-base">{review.user}</CardTitle>
                                    <ProductStars rating={review.rating} />
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{review.comment}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            ) : (
                <p className="text-muted-foreground">No reviews yet for this product.</p>
            )}
        </div>
        <div className="md:col-span-1">
          <Suspense fallback={<Skeleton className="h-96 w-full" />}>
             <AIRecommendations product={product} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

// Client component for the button to use hooks
function AddToCartButton({ product }: { product: Product }) {
  'use client';
  const { useCart } = require('@/hooks/use-cart');
  const { useToast } = require('@/hooks/use-toast');
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    addToCart(product);
    toast({
      title: 'Added to cart',
      description: `${product.name} is now in your cart.`,
    });
  };

  return <Button onClick={handleAddToCart} size="lg">Add to Cart</Button>;
}
