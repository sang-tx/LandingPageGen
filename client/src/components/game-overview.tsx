export function GameOverview() {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-5xl font-gaming font-bold mb-6">
              <span className="gaming-gradient bg-clip-text text-transparent">Epic</span> Gaming Experience
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Nexus Warriors pushes the boundaries of what's possible in gaming. Built with next-generation technology, 
              our game delivers stunning visuals, fluid gameplay, and an immersive universe that responds to your every decision.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Whether you're exploring vast alien worlds, engaging in intense PvP battles, or crafting your legendary arsenal, 
              every moment in Nexus Warriors is designed to keep you on the edge of your seat.
            </p>
            <div className="flex flex-wrap gap-4">
              <span className="bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-semibold" data-testid="tag-action-rpg">
                Action RPG
              </span>
              <span className="bg-secondary/20 text-secondary px-4 py-2 rounded-full text-sm font-semibold" data-testid="tag-multiplayer">
                Multiplayer
              </span>
              <span className="bg-accent/20 text-accent px-4 py-2 rounded-full text-sm font-semibold" data-testid="tag-open-world">
                Open World
              </span>
              <span className="bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-semibold" data-testid="tag-cross-platform">
                Cross-Platform
              </span>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1552820728-8b83bb6b773f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Intense gaming battle scene with futuristic warriors" 
              className="rounded-2xl shadow-2xl floating" 
            />
            <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground p-6 rounded-xl shadow-lg" data-testid="feature-badge">
              <div className="text-2xl font-bold">4K HDR</div>
              <div className="text-sm opacity-90">Ultra Graphics</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
