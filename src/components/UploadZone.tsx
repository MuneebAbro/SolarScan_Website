import { useState, useCallback } from "react";
import { Upload, Image as ImageIcon, Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import Tesseract from "tesseract.js";

interface UploadZoneProps {
  onTextExtracted: (text: string) => void;
}

export const UploadZone = ({ onTextExtracted }: UploadZoneProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [preview, setPreview] = useState<string | null>(null);
  const { toast } = useToast();

  const processImage = async (file: File) => {
    setIsProcessing(true);
    setProgress(0);

    try {
      const result = await Tesseract.recognize(file, "eng", {
        logger: (m) => {
          if (m.status === "recognizing text") {
            setProgress(Math.round(m.progress * 100));
          }
        },
      });

      const extractedText = result.data.text;
      
      if (extractedText.trim().length < 50) {
        toast({
          title: "Low quality text",
          description: "The image quality might be too low. Try a clearer image or enter details manually.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Text extracted successfully!",
          description: "Analyzing your bill...",
        });
        onTextExtracted(extractedText);
      }
    } catch (error) {
      console.error("OCR Error:", error);
      toast({
        title: "Processing failed",
        description: "Could not read the bill. Please try again or enter details manually.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
      setProgress(0);
    }
  };

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) {
      toast({
        title: "Invalid file type",
        description: "Please upload an image file (JPG, PNG, etc.)",
        variant: "destructive",
      });
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please upload an image smaller than 10MB",
        variant: "destructive",
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    processImage(file);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleClick = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) handleFile(file);
    };
    input.click();
  };

  return (
    <Card
      className={`
        relative overflow-hidden transition-all duration-300 cursor-pointer
        ${isDragging ? "border-primary border-2 shadow-glow" : "border-border hover:border-primary/50"}
        ${isProcessing ? "pointer-events-none" : ""}
      `}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={!isProcessing ? handleClick : undefined}
    >
      <div className="p-8 md:p-12">
        {preview && !isProcessing && (
          <div className="mb-6 rounded-lg overflow-hidden max-h-64">
            <img src={preview} alt="Bill preview" className="w-full h-full object-contain" />
          </div>
        )}

        <div className="text-center space-y-4">
          {isProcessing ? (
            <>
              <Loader2 className="h-12 w-12 mx-auto text-primary animate-spin" />
              <div className="space-y-2">
                <p className="text-lg font-medium">Processing your bill...</p>
                <div className="w-full max-w-xs mx-auto bg-muted rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-sm text-muted-foreground">{progress}% complete</p>
              </div>
            </>
          ) : (
            <>
              <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full p-6 w-fit mx-auto">
                {preview ? (
                  <ImageIcon className="h-12 w-12 text-primary" />
                ) : (
                  <Upload className="h-12 w-12 text-primary" />
                )}
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  {preview ? "Upload Another Bill" : "Upload Your Electricity Bill"}
                </h3>
                <p className="text-muted-foreground">
                  Drag and drop or click to browse
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Supports JPG, PNG (max 10MB)
                </p>
              </div>

              <Button variant="outline" size="lg" className="mt-4">
                <Upload className="h-4 w-4 mr-2" />
                Choose File
              </Button>
            </>
          )}
        </div>
      </div>
    </Card>
  );
};
