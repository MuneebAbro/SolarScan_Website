import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Zap, TrendingDown, DollarSign, Clock, Leaf } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

interface ResultsData {
  parsedFields: {
    unitsKWh: number | null;
    totalCost: number | null;
    costPerUnit: number | null;
    billingDate: string | null;
    location: string | null;
  };
  recommendation: {
    suggestedSystemKw: number | null;
    estMonthlyProductionKwh: number | null;
    estMonthlySavings: number | null;
    approxInstallCost: number | null;
    costBreakdown: {
      panels: number;
      inverterAndBalance: number;
      installation: number;
    };
    paybackYears: number | null;
    co2ReductionTonsPerYear: number | null;
    percentOffset: number | null;
    notes: string[];
  };
}

interface ResultsDisplayProps {
  data: ResultsData;
}

export const ResultsDisplay = ({ data }: ResultsDisplayProps) => {
  const { parsedFields, recommendation } = data;

  const handleDownloadPDF = async () => {
    const element = document.getElementById("results-container");
    if (!element) return;

    const canvas = await html2canvas(element, {
      scale: 2,
      backgroundColor: "#ffffff",
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const imgWidth = 210;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
    pdf.save("solarscan-analysis.pdf");
  };

  const costBreakdownData = recommendation.costBreakdown
    ? [
        { name: "Solar Panels", value: recommendation.costBreakdown.panels, fill: "hsl(var(--primary))" },
        { name: "Inverter & Balance", value: recommendation.costBreakdown.inverterAndBalance, fill: "hsl(var(--secondary))" },
        { name: "Installation", value: recommendation.costBreakdown.installation, fill: "hsl(var(--accent))" },
      ]
    : [];

  const savingsData = [
    {
      name: "Monthly",
      savings: recommendation.estMonthlySavings || 0,
      fill: "hsl(var(--primary))",
    },
    {
      name: "Yearly",
      savings: (recommendation.estMonthlySavings || 0) * 12,
      fill: "hsl(var(--secondary))",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Your Solar Analysis
        </h2>
        <Button onClick={handleDownloadPDF} variant="outline" size="lg">
          <Download className="h-4 w-4 mr-2" />
          Download Report
        </Button>
      </div>

      <div id="results-container" className="space-y-6">
        {/* Key Metrics */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-primary/20 p-3 rounded-lg">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Recommended System</p>
                <p className="text-2xl font-bold text-primary">
                  {recommendation.suggestedSystemKw?.toFixed(2)} kW
                </p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Produces ~{recommendation.estMonthlyProductionKwh?.toFixed(0)} kWh/month
            </p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-secondary/5 to-secondary/10 border-secondary/20">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-secondary/20 p-3 rounded-lg">
                <TrendingDown className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Monthly Savings</p>
                <p className="text-2xl font-bold text-secondary">
                  Rs. {recommendation.estMonthlySavings?.toLocaleString()}
                </p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              {recommendation.percentOffset?.toFixed(0)}% of your bill offset
            </p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-accent/20 p-3 rounded-lg">
                <Clock className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Payback Period</p>
                <p className="text-2xl font-bold text-accent">
                  {recommendation.paybackYears?.toFixed(1)} years
                </p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Return on investment timeline
            </p>
          </Card>
        </div>

        {/* Financial Details */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-primary" />
              Investment Breakdown
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-lg">Total Investment</span>
                <span className="text-2xl font-bold text-primary">
                  Rs. {recommendation.approxInstallCost?.toLocaleString()}
                </span>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={costBreakdownData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {costBreakdownData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => `Rs. ${value.toLocaleString()}`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <TrendingDown className="h-5 w-5 text-secondary" />
              Savings Projection
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={savingsData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip formatter={(value: number) => `Rs. ${value.toLocaleString()}`} />
                  <Legend />
                  <Bar dataKey="savings" fill="hsl(var(--secondary))" name="Savings (PKR)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 p-4 bg-secondary/10 rounded-lg">
              <p className="text-sm text-muted-foreground">25-Year Savings</p>
              <p className="text-2xl font-bold text-secondary">
                Rs. {((recommendation.estMonthlySavings || 0) * 12 * 25).toLocaleString()}
              </p>
            </div>
          </Card>
        </div>

        {/* Environmental Impact */}
        <Card className="p-6 bg-gradient-to-br from-secondary/5 to-secondary/10">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-secondary/20 p-3 rounded-lg">
              <Leaf className="h-6 w-6 text-secondary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">Environmental Impact</h3>
              <p className="text-sm text-muted-foreground">Your contribution to a greener Pakistan</p>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-background/50 rounded-lg">
              <p className="text-3xl font-bold text-secondary">
                {recommendation.co2ReductionTonsPerYear?.toFixed(2)}
              </p>
              <p className="text-sm text-muted-foreground">Tons CO₂ saved/year</p>
            </div>
            <div className="text-center p-4 bg-background/50 rounded-lg">
              <p className="text-3xl font-bold text-secondary">
                {((recommendation.co2ReductionTonsPerYear || 0) * 25).toFixed(0)}
              </p>
              <p className="text-sm text-muted-foreground">Tons CO₂ saved in 25 years</p>
            </div>
            <div className="text-center p-4 bg-background/50 rounded-lg">
              <p className="text-3xl font-bold text-secondary">
                {Math.round((recommendation.co2ReductionTonsPerYear || 0) * 47)}
              </p>
              <p className="text-sm text-muted-foreground">Trees equivalent/year</p>
            </div>
          </div>
        </Card>

        {/* Bill Details */}
        <Card className="p-6">
          <h3 className="text-xl font-semibold mb-4">Your Bill Details</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Monthly Consumption</p>
              <p className="text-lg font-semibold">{parsedFields.unitsKWh} kWh</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Bill Amount</p>
              <p className="text-lg font-semibold">Rs. {parsedFields.totalCost?.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Cost Per Unit</p>
              <p className="text-lg font-semibold">Rs. {parsedFields.costPerUnit?.toFixed(2)}</p>
            </div>
            {parsedFields.location && (
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="text-lg font-semibold capitalize">{parsedFields.location}</p>
              </div>
            )}
          </div>
        </Card>

        {/* Notes */}
        {recommendation.notes && recommendation.notes.length > 0 && (
          <Card className="p-6 bg-accent/5 border-accent/20">
            <h3 className="text-lg font-semibold mb-3 text-accent">Important Notes</h3>
            <ul className="space-y-2">
              {recommendation.notes.map((note, idx) => (
                <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                  <span className="text-accent mt-0.5">•</span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </div>
    </div>
  );
};
