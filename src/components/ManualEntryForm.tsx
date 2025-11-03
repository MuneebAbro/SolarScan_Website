import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calculator } from "lucide-react";

interface ManualEntryFormProps {
  onSubmit: (data: {
    unitsKWh: number;
    totalCost: number;
    city: string;
    budget?: number;
  }) => void;
  isLoading: boolean;
}

export const ManualEntryForm = ({ onSubmit, isLoading }: ManualEntryFormProps) => {
  const [formData, setFormData] = useState({
    unitsKWh: "",
    totalCost: "",
    city: "lahore",
    budget: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const data = {
      unitsKWh: parseFloat(formData.unitsKWh),
      totalCost: parseFloat(formData.totalCost),
      city: formData.city,
      budget: formData.budget ? parseFloat(formData.budget) : undefined,
    };

    onSubmit(data);
  };

  const isValid = formData.unitsKWh && formData.totalCost && formData.city;

  return (
    <Card className="p-6 md:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-gradient-to-br from-accent/20 to-accent/10 p-3 rounded-lg">
          <Calculator className="h-6 w-6 text-accent" />
        </div>
        <h3 className="text-xl font-semibold">Enter Bill Details Manually</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="units">Units Consumed (kWh) *</Label>
            <Input
              id="units"
              type="number"
              placeholder="e.g., 450"
              value={formData.unitsKWh}
              onChange={(e) => setFormData({ ...formData, unitsKWh: e.target.value })}
              required
              min="0"
              step="0.01"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="cost">Total Bill Amount (PKR) *</Label>
            <Input
              id="cost"
              type="number"
              placeholder="e.g., 12500"
              value={formData.totalCost}
              onChange={(e) => setFormData({ ...formData, totalCost: e.target.value })}
              required
              min="0"
              step="0.01"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="city">City *</Label>
            <Select value={formData.city} onValueChange={(value) => setFormData({ ...formData, city: value })}>
              <SelectTrigger id="city">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="karachi">Karachi</SelectItem>
                <SelectItem value="lahore">Lahore</SelectItem>
                <SelectItem value="islamabad">Islamabad</SelectItem>
                <SelectItem value="peshawar">Peshawar</SelectItem>
                <SelectItem value="default">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="budget">Budget for Solar (PKR) - Optional</Label>
            <Input
              id="budget"
              type="number"
              placeholder="e.g., 500000"
              value={formData.budget}
              onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
              min="0"
              step="1000"
            />
          </div>
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={!isValid || isLoading}
          className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90"
        >
          {isLoading ? "Analyzing..." : "Calculate Solar Savings"}
        </Button>
      </form>
    </Card>
  );
};
