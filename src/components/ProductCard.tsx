import { useState } from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Plus } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/hooks/use-toast';

interface ProductCardProps {
  id: string;
  name: string;
  image: string;
  basePrice: number;
  unit: string;
  quantities: { value: string; price: number }[];
}

const ProductCard = ({ id, name, image, basePrice, unit, quantities }: ProductCardProps) => {
  const [selectedQuantity, setSelectedQuantity] = useState(quantities[0].value);
  const [selectedAmount, setSelectedAmount] = useState(1);
  const { addToCart } = useCart();
  const { toast } = useToast();

  const currentPrice = quantities.find(q => q.value === selectedQuantity)?.price || basePrice;

  const handleAddToCart = () => {
    addToCart({
      id: `${id}-${selectedQuantity}`,
      name,
      price: currentPrice,
      quantity: selectedQuantity,
      selectedQuantity: selectedAmount,
      image,
      unit
    });

    toast({
      title: "Added to cart!",
      description: `${selectedAmount} × ${name} (${selectedQuantity}) added to your cart.`,
    });
  };

  return (
    <Card className="group hover:shadow-dairy transition-all duration-300 overflow-hidden bg-gradient-card border-0">
      <CardContent className="p-0">
        <div className="relative overflow-hidden">
          <img 
            src={image} 
            alt={name}
            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground">
            Fresh
          </Badge>
        </div>
        
        <div className="p-4">
          <h3 className="text-lg font-semibold mb-2">{name}</h3>
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Quantity:</label>
              <Select value={selectedQuantity} onValueChange={setSelectedQuantity}>
                <SelectTrigger className="w-full mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {quantities.map((q) => (
                    <SelectItem key={q.value} value={q.value}>
                      {q.value} - Rs.{q.price}/{unit}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">Amount:</label>
              <Select value={selectedAmount.toString()} onValueChange={(value) => setSelectedAmount(parseInt(value))}>
                <SelectTrigger className="w-full mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5].map((amount) => (
                    <SelectItem key={amount} value={amount.toString()}>
                      {amount} × {selectedQuantity}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="text-2xl font-bold text-primary">
                Rs.{currentPrice * selectedAmount}
              </div>
              <div className="text-sm text-muted-foreground">
                Rs.{currentPrice}/{unit}
              </div>
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button 
          onClick={handleAddToCart}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;