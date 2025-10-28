import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Sparkles } from "lucide-react";

interface FormData {
  time: string;
  temperature: string;
  activity: string;
}

const drinkRecommendations: { [key: string]: string } = {
  "0-0-1": "Green Tea",
  "0-2-0": "Coffee",
  "1-2-1": "Lemon Juice",
  "1-0-0": "Smoothie",
  "2-1-1": "Herbal Tea",
  "2-0-0": "Soup",
  "3-1-1": "Milk",
  "3-0-0": "Hot Chocolate",
};

const drinkDescriptions: { [key: string]: string } = {
  "Green Tea": "Rich in antioxidants, perfect for a focused morning",
  "Coffee": "Energizing and warm, ideal for starting your day",
  "Lemon Juice": "Refreshing and vitamin-packed for afternoon energy",
  "Smoothie": "Nutrient-dense and cooling for a relaxing afternoon",
  "Herbal Tea": "Calming and soothing for evening productivity",
  "Soup": "Warm and nourishing for a cozy evening",
  "Milk": "Gentle and comforting for nighttime work",
  "Hot Chocolate": "Sweet and relaxing before bed",
};

export const DrinkRecommendation = () => {
  const [formData, setFormData] = useState<FormData>({
    time: "",
    temperature: "",
    activity: "",
  });
  const [recommendation, setRecommendation] = useState<string>("");
  const [showResult, setShowResult] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const timeMap: { [key: string]: number } = { Morning: 0, Afternoon: 1, Evening: 2, Night: 3 };
    const tempMap: { [key: string]: number } = { Cold: 0, Warm: 1, Hot: 2 };
    const actMap: { [key: string]: number } = { Resting: 0, Working: 1 };

    const key = `${timeMap[formData.time]}-${tempMap[formData.temperature]}-${actMap[formData.activity]}`;
    const drink = drinkRecommendations[key] || "Water";
    
    setRecommendation(drink);
    setShowResult(true);
  };

  const isFormValid = formData.time && formData.temperature && formData.activity;

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8">
      <Card className="p-8 shadow-[var(--shadow-card)] border-border/50 backdrop-blur-sm bg-card/95">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="time" className="text-foreground font-medium">
                What time of day is it?
              </Label>
              <Select
                value={formData.time}
                onValueChange={(value) => setFormData({ ...formData, time: value })}
              >
                <SelectTrigger id="time" className="w-full">
                  <SelectValue placeholder="Select time of day" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Morning">Morning</SelectItem>
                  <SelectItem value="Afternoon">Afternoon</SelectItem>
                  <SelectItem value="Evening">Evening</SelectItem>
                  <SelectItem value="Night">Night</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="temperature" className="text-foreground font-medium">
                What's the temperature?
              </Label>
              <Select
                value={formData.temperature}
                onValueChange={(value) => setFormData({ ...formData, temperature: value })}
              >
                <SelectTrigger id="temperature" className="w-full">
                  <SelectValue placeholder="Select temperature" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Cold">Cold</SelectItem>
                  <SelectItem value="Warm">Warm</SelectItem>
                  <SelectItem value="Hot">Hot</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="activity" className="text-foreground font-medium">
                What are you doing?
              </Label>
              <Select
                value={formData.activity}
                onValueChange={(value) => setFormData({ ...formData, activity: value })}
              >
                <SelectTrigger id="activity" className="w-full">
                  <SelectValue placeholder="Select activity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Working">Working</SelectItem>
                  <SelectItem value="Resting">Resting</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button
            type="submit"
            disabled={!isFormValid}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 rounded-xl transition-all duration-300 disabled:opacity-50"
          >
            <Sparkles className="mr-2 h-5 w-5" />
            Get My Recommendation
          </Button>
        </form>
      </Card>

      {showResult && (
        <Card className="p-8 shadow-[var(--shadow-card)] border-border/50 bg-gradient-wellness animate-slide-up">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 mb-2">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-white">Your Perfect Drink</h3>
            <p className="text-5xl font-bold text-white">{recommendation}</p>
            <p className="text-lg text-white/90 max-w-md mx-auto">
              {drinkDescriptions[recommendation]}
            </p>
          </div>
        </Card>
      )}
    </div>
  );
};
