import { Button } from "@/components/ui/button";
import { Download, Gamepad2, Shield, Gift, Clock } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h2 className="text-5xl font-gaming font-bold mb-6">
          Ready to <span className="gaming-gradient bg-clip-text text-transparent">Begin</span> Your Journey?
        </h2>
        <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
          Join millions of players in the ultimate gaming experience. Download now and start your legendary adventure in Nexus Warriors.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8">
          <Button 
            className="bg-primary hover:bg-blue-600 text-primary-foreground px-10 py-5 rounded-xl font-bold text-xl transition-all duration-300 glow-effect min-w-[250px]"
            data-testid="button-free-download"
          >
            <Download className="w-6 h-6 mr-3" />
            Free Download
          </Button>
          <Button 
            variant="outline"
            className="border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground px-10 py-5 rounded-xl font-bold text-xl transition-all duration-300 min-w-[250px]"
            data-testid="button-play-browser"
          >
            <Gamepad2 className="w-6 h-6 mr-3" />
            Play in Browser
          </Button>
        </div>

        <div className="flex justify-center space-x-8 text-sm text-muted-foreground">
          <div className="flex items-center" data-testid="feature-safe">
            <Shield className="w-4 h-4 mr-2 text-accent" />
            100% Safe & Secure
          </div>
          <div className="flex items-center" data-testid="feature-free">
            <Gift className="w-4 h-4 mr-2 text-accent" />
            Free to Play
          </div>
          <div className="flex items-center" data-testid="feature-setup">
            <Clock className="w-4 h-4 mr-2 text-accent" />
            5 Minute Setup
          </div>
        </div>
      </div>
    </section>
  );
}
