import { Card, CardContent } from '@/components/ui/card';
import { Users, MapPin, Award, Leaf } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Leaf className="h-12 w-12 text-primary" />,
      title: "100% Natural",
      description: "We believe in keeping things natural. No artificial additives, preservatives, or hormones - just pure, farm-fresh goodness."
    },
    {
      icon: <Award className="h-12 w-12 text-primary" />,
      title: "Premium Quality",
      description: "Every product undergoes rigorous quality checks to ensure you receive only the finest dairy products."
    },
    {
      icon: <MapPin className="h-12 w-12 text-primary" />,
      title: "Local Partnership",
      description: "We work directly with local dairy farmers to support our community and ensure the freshest products."
    },
    {
      icon: <Users className="h-12 w-12 text-primary" />,
      title: "Family Owned",
      description: "A family business that has been serving fresh dairy products for generations with love and care."
    }
  ];

  return (
    <div className="min-h-screen bg-dairy-cream py-8">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About FreshDairy
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            For over three generations, FreshDairy has been committed to bringing you the purest, 
            freshest dairy products straight from our family farms. We believe that great taste 
            comes from great care - in how we treat our animals, our land, and our community.
          </p>
        </div>

        {/* Story Section */}
        <div className="mb-16">
          <Card className="border-0 shadow-card-dairy">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      Founded in 1985 by the Muhammad Farooque Shah, FreshDairy began as a small local 
                      dairy farm with just a handful of cows and a simple dream: to provide 
                      the community with the freshest, most nutritious dairy products possible.
                    </p>
                    <p>
                      Today, we partner with over 50 local dairy farmers across the region, 
                      maintaining the same commitment to quality and freshness that started 
                      it all. Every morning, our team collects fresh milk from our partner 
                      farms and processes it with the utmost care.
                    </p>
                    <p>
                      What sets us apart is our promise of delivering farm-fresh products 
                      to your doorstep within 30 minutes. This isn't just about speed - 
                      it's about preserving the natural goodness and taste that can only 
                      come from truly fresh dairy.
                    </p>
                  </div>
                </div>
                <div className="bg-gradient-hero rounded-lg p-8 text-white">
                  <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                  <p className="text-lg">
                    To provide families with the freshest, most nutritious dairy products 
                    while supporting local farmers and sustainable farming practices. 
                    We're not just delivering milk - we're delivering trust, quality, 
                    and the taste of home.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center border-0 shadow-card-dairy hover:shadow-dairy transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex justify-center mb-4">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <Card className="border-0 shadow-card-dairy bg-gradient-hero text-white">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">25+</div>
                <div className="text-lg">Years of Experience</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">50+</div>
                <div className="text-lg">Partner Farms</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">10,000+</div>
                <div className="text-lg">Happy Customers</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">30</div>
                <div className="text-lg">Minutes Delivery</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default About;