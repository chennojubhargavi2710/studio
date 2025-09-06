import { getAIProductRecommendations } from '@/ai/flows/ai-product-recommendations';
import type { Product } from '@/lib/types';
import { products } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Lightbulb } from 'lucide-react';
import { ProductCard } from './product-card';

interface AIRecommendationsProps {
    product: Product;
}

export async function AIRecommendations({ product }: AIRecommendationsProps) {
    const aiResponse = await getAIProductRecommendations({
        productName: product.name,
        productCategory: product.category,
        productDescription: product.description,
    });
    
    const recommendedProductsData = products.filter(p => 
        aiResponse.recommendedProducts.includes(p.name) && p.id !== product.id
    ).slice(0, 2); // Show max 2 recommendations

    if (recommendedProductsData.length === 0) {
        return null;
    }

    return (
        <Card className="bg-secondary/50">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline text-lg">
                    <Lightbulb className="h-5 w-5 text-primary" />
                    <span>AI Recommendations</span>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground italic">
                    "{aiResponse.reasoning}"
                </p>
                <div className="space-y-4">
                    {recommendedProductsData.map(p => (
                       <ProductCard key={p.id} product={p} />
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
