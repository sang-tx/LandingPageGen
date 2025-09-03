import { Button } from "@/components/ui/button";
import { ChevronDown, Play, Download } from "lucide-react";

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080" 
          alt="Futuristic gaming cityscape" 
          className="w-full h-full object-cover opacity-40" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background/80"></div>
      </div>
      
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <h1 className="text-6xl md:text-8xl font-gaming font-black mb-6 neon-text">
          <span className="gaming-gradient bg-clip-text text-transparent">NEXUS</span>
          <br />
          <span className="text-4xl md:text-6xl text-foreground">WARRIORS</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
          Enter a world where reality bends to your will. Experience next-generation gaming with cutting-edge graphics, immersive storytelling, and competitive multiplayer action.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <Button 
            className="bg-primary hover:bg-blue-600 text-primary-foreground px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 glow-effect min-w-[200px]"
            data-testid="button-play-free"
          >
            <Play className="w-5 h-5 mr-2" />
            Play Free Now
          </Button>
          <Button 
            variant="outline"
            className="border-2 border-secondary text-secondary hover:bg-secondary hover:text-accent-foreground px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 min-w-[200px]"
            data-testid="button-download"
          >
            <Download className="w-5 h-5 mr-2" />
            Download Game
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="glass-effect p-6 rounded-lg" data-testid="stat-players">
            <div className="text-3xl font-bold text-accent mb-2">50M+</div>
            <div className="text-muted-foreground">Active Players</div>
          </div>
          <div className="glass-effect p-6 rounded-lg" data-testid="stat-rating">
            <div className="text-3xl font-bold text-accent mb-2">4.9★</div>
            <div className="text-muted-foreground">User Rating</div>
          </div>
          <div className="glass-effect p-6 rounded-lg" data-testid="stat-modes">
            <div className="text-3xl font-bold text-accent mb-2">100+</div>
            <div className="text-muted-foreground">Game Modes</div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <ChevronDown className="text-primary text-2xl" />
      </div>
    </section>
  );
}
