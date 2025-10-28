import { DrinkRecommendation } from "@/components/DrinkRecommendation";
import heroImage from "@/assets/hero-drinks.jpg";
import { Droplets } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-wellness opacity-10" />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="relative container mx-auto px-4 py-20 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6 animate-fade-in">
            <Droplets className="h-10 w-10 text-primary" />
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 animate-fade-in">
            Healthy Drink Recommendations
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 animate-fade-in">
            Get personalized drink suggestions based on your time of day, temperature, and activity.
            Powered by smart recommendations for your wellness.
          </p>
        </div>
      </section>

      {/* Recommendation Form Section */}
      <section className="container mx-auto px-4 py-16">
        <DrinkRecommendation />
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-20 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>Stay hydrated, stay healthy! 🥤</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
