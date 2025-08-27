import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Truck, Clock, Leaf, Award } from 'lucide-react';
import heroImage from '@/assets/hero-dairy.jpg';

const Home = () => {
  const features = [
    {
      icon: <Truck className="h-8 w-8 text-primary" />,
      title: "Fast Delivery",
      description: "Get fresh dairy products delivered to your doorstep in just 30 minutes"
    },
    {
      icon: <Leaf className="h-8 w-8 text-primary" />,
      title: "100% Natural",
      description: "Our products are sourced from local farms with no artificial additives"
    },
    {
      icon: <Award className="h-8 w-8 text-primary" />,
      title: "Premium Quality",
      description: "We ensure the highest quality standards for all our dairy products"
    },
    {
      icon: <Clock className="h-8 w-8 text-primary" />,
      title: "Always Fresh",
      description: "Daily fresh production ensures you get the best quality every time"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-float">
            Fresh Milk & Ghee
          </h1>
          <p className="text-2xl md:text-3xl mb-4">
            at Your Doorstep in
          </p>
          <p className="text-4xl md:text-5xl font-bold text-dairy-light-green mb-8">
            30 Minutes
          </p>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Experience the pure taste of farm-fresh dairy products delivered straight from our local farms to your home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg">
                Shop Now
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary px-8 py-3 text-lg">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-dairy-cream">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Why Choose FreshDairy?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're committed to bringing you the finest dairy products with unmatched freshness and quality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center border-0 shadow-card-dairy bg-white hover:shadow-dairy transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Taste the Difference?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust FreshDairy for their daily dairy needs.
          </p>
          <Link to="/products">
            <Button size="lg" variant="secondary" className="px-8 py-3 text-lg">
              Start Shopping
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;