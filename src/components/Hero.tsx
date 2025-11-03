import { Sun } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-primary/10 to-secondary/5 py-20 px-4">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmEgNTAwIiBmaWxsLW9wYWNpdHk9IjAuMDUiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40"></div>
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="flex items-center justify-center mb-6">
          <div className="bg-gradient-to-br from-primary to-secondary p-4 rounded-2xl shadow-glow">
            <Sun className="h-12 w-12 text-primary-foreground" />
          </div>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-center mb-6 bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent">
          SolarScan
        </h1>
        
        <p className="text-xl md:text-2xl text-center text-muted-foreground max-w-3xl mx-auto mb-4">
          Transform Your Electricity Bills into Solar Savings
        </p>
        
        <p className="text-center text-muted-foreground max-w-2xl mx-auto">
          Upload your LESCO, K-Electric, or any Pakistan electricity bill and get instant solar panel recommendations with accurate ROI calculations
        </p>
      </div>
    </section>
  );
};
