import ProductCard from '@/components/ProductCard';
import milkImage from '@/assets/milk-product.jpg';
import gheeImage from '@/assets/ghee-product.jpg';
import dahiImage from '@/assets/dahi-product.jpg';
import butterImage from '@/assets/butter-product.jpg';

const Products = () => {
  const products = [
    {
      id: 'milk',
      name: 'Fresh Milk',
      image: milkImage,
      basePrice: 150, // 1 Liter Milk = Rs.150
      unit: 'liter',
      quantities: [
        { value: '250ml', price: 40 },   // 1/4 Liter
        { value: '500ml', price: 80 },   // Half Liter
        { value: '1L', price: 150 }      // 1 Liter
      ]
    },
    {
      id: 'ghee',
      name: 'Desi Ghee',
      image: gheeImage,
      basePrice: 2200, // 1kg Ghee = Rs.2200
      unit: 'kg',
      quantities: [
        { value: '250g', price: 550 },
        { value: '500g', price: 1100 },
        { value: '1kg', price: 2200 }
      ]
    },
    {
      id: 'dahi',
      name: 'Fresh Dahi (Yogurt)',
      image: dahiImage,
      basePrice: 180, // 1kg Dahi = Rs.180
      unit: 'kg',
      quantities: [
        { value: '250g', price: 50 },
        { value: '500g', price: 90 },
        { value: '1kg', price: 180 }
      ]
    },
    {
      id: 'butter',
      name: 'Makhan (Butter)',
      image: butterImage,
      basePrice: 1200, // 1kg Butter = Rs.1200
      unit: 'kg',
      quantities: [
        { value: '250g', price: 300 },
        { value: '500g', price: 600 },
        { value: '1kg', price: 1200 }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-dairy-cream py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Our Fresh Products
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our range of premium dairy products, all sourced from local farms and delivered fresh to your doorstep.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              image={product.image}
              basePrice={product.basePrice}
              unit={product.unit}
              quantities={product.quantities}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
