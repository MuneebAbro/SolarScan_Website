import { useState } from "react";
import { Hero } from "@/components/Hero";
import { UploadZone } from "@/components/UploadZone";
import { ManualEntryForm } from "@/components/ManualEntryForm";
import { ResultsDisplay } from "@/components/ResultsDisplay";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [results, setResults] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { toast } = useToast();

  const analyzeBill = async (payload: { text?: string; fields?: any; budget?: number; city?: string }) => {
    setIsAnalyzing(true);
    
    try {
      const response = await fetch("https://ss-sand-three.vercel.app/api/analyze-bill", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Analysis failed");
      }

      const data = await response.json();
      
      if (data.success) {
        setResults(data);
        toast({
          title: "Analysis Complete!",
          description: "Your solar recommendations are ready.",
        });
        
        // Scroll to results
        setTimeout(() => {
          document.getElementById("results-section")?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      } else {
        throw new Error(data.error || "Analysis failed");
      }
    } catch (error) {
      console.error("Analysis error:", error);
      toast({
        title: "Analysis Failed",
        description: "Could not analyze your bill. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleTextExtracted = (text: string) => {
    analyzeBill({ text });
  };

  const handleManualSubmit = (formData: {
    unitsKWh: number;
    totalCost: number;
    city: string;
    budget?: number;
  }) => {
    analyzeBill({
      fields: {
        unitsKWh: formData.unitsKWh,
        totalCost: formData.totalCost,
        location: formData.city,
      },
      budget: formData.budget,
      city: formData.city,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Hero />
      
      <div className="container mx-auto max-w-5xl px-4 py-12">
        <div className="mb-12">
          <Tabs defaultValue="upload" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="upload" className="text-lg">
                📸 Upload Bill Image
              </TabsTrigger>
              <TabsTrigger value="manual" className="text-lg">
                ✍️ Enter Manually
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="upload">
              <UploadZone onTextExtracted={handleTextExtracted} />
            </TabsContent>
            
            <TabsContent value="manual">
              <ManualEntryForm onSubmit={handleManualSubmit} isLoading={isAnalyzing} />
            </TabsContent>
          </Tabs>
        </div>

        {results && (
          <div id="results-section" className="mt-12">
            <ResultsDisplay data={results} />
          </div>
        )}

        {!results && (
          <div className="text-center py-12 text-muted-foreground">
            <p className="text-lg">Upload your bill or enter details to see your solar recommendations</p>
          </div>
        )}
      </div>

      <footer className="border-t mt-20 py-8">
        <div className="container mx-auto max-w-5xl px-4 text-center text-muted-foreground">
          <p>© 2025 SolarScan - Empowering Pakistan with Solar Energy</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
