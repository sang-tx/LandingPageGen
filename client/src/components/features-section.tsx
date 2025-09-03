import { Globe, Users, Sparkles, Settings, Trophy, Smartphone } from "lucide-react";

const features = [
  {
    icon: Globe,
    title: "Massive Open World",
    description: "Explore a vast universe with over 1000 planets, each with unique environments, creatures, and challenges waiting to be discovered.",
    color: "text-primary"
  },
  {
    icon: Users,
    title: "Multiplayer Battles",
    description: "Join forces with friends or compete against players worldwide in epic 100-player battles with real-time strategy elements.",
    color: "text-secondary"
  },
  {
    icon: Sparkles,
    title: "Unique Abilities",
    description: "Master over 200 unique abilities and spells, each with distinct visual effects and strategic applications in combat.",
    color: "text-accent"
  },
  {
    icon: Settings,
    title: "Advanced Crafting",
    description: "Create legendary weapons and armor using our deep crafting system with millions of possible combinations and effects.",
    color: "text-primary"
  },
  {
    icon: Trophy,
    title: "Competitive Esports",
    description: "Compete in ranked tournaments with seasonal rewards, climb the leaderboards, and prove your skills on the global stage.",
    color: "text-secondary"
  },
  {
    icon: Smartphone,
    title: "Cross-Platform Play",
    description: "Play seamlessly across PC, console, and mobile devices with synchronized progress and cross-platform multiplayer support.",
    color: "text-accent"
  }
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-gaming font-bold mb-6">
            Game <span className="gaming-gradient bg-clip-text text-transparent">Features</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover the revolutionary features that make Nexus Warriors the ultimate gaming experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="feature-card glass-effect p-8 rounded-2xl"
              data-testid={`feature-card-${index}`}
            >
              <div className={`${feature.color} mb-4`}>
                <feature.icon className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
