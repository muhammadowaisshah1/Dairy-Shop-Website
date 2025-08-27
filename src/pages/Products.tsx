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
      basePrice: 25,
      unit: 'liter',
      quantities: [
        { value: '250ml', price: 15 },
        { value: '500ml', price: 25 },
        { value: '1L', price: 50 }
      ]
    },
    {
      id: 'ghee',
      name: 'Desi Ghee',
      image: gheeImage,
      basePrice: 150,
      unit: 'kg',
      quantities: [
        { value: '250g', price: 150 },
        { value: '500g', price: 280 },
        { value: '1kg', price: 550 }
      ]
    },
    {
      id: 'dahi',
      name: 'Fresh Dahi (Yogurt)',
      image: dahiImage,
      basePrice: 30,
      unit: 'kg',
      quantities: [
        { value: '250g', price: 30 },
        { value: '500g', price: 55 },
        { value: '1kg', price: 100 }
      ]
    },
    {
      id: 'butter',
      name: 'Makhan (Butter)',
      image: butterImage,
      basePrice: 80,
      unit: 'kg',
      quantities: [
        { value: '250g', price: 80 },
        { value: '500g', price: 150 },
        { value: '1kg', price: 280 }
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