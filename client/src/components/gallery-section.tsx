import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Images } from "lucide-react";

const screenshots = [
  {
    src: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    alt: "Epic space battle with starships and explosions",
    title: "Space Combat",
    description: "Epic fleet battles"
  },
  {
    src: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    alt: "Alien planet surface with strange rock formations and purple sky",
    title: "Alien Worlds",
    description: "Explore new planets"
  },
  {
    src: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    alt: "Futuristic character in high-tech armor with glowing elements",
    title: "Character Design",
    description: "Customize your warrior"
  },
  {
    src: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    alt: "Underwater futuristic city with bioluminescent architecture",
    title: "Underwater Cities",
    description: "Discover hidden realms"
  },
  {
    src: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    alt: "Giant robot mech in urban combat environment with explosions",
    title: "Mech Combat",
    description: "Pilot giant machines"
  },
  {
    src: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    alt: "Team of futuristic soldiers coordinating in high-tech environment",
    title: "Team Play",
    description: "Coordinate with allies"
  }
];

export function GallerySection() {
  return (
    <section id="gallery" className="py-24 bg-gradient-to-b from-card to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-gaming font-bold mb-6">
            <span className="gaming-gradient bg-clip-text text-transparent">Epic</span> Screenshots
          </h2>
          <p className="text-xl text-muted-foreground">
            Witness the stunning visuals and immersive gameplay of Nexus Warriors
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {screenshots.map((screenshot, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-2xl"
              data-testid={`screenshot-${index}`}
            >
              <img 
                src={screenshot.src}
                alt={screenshot.alt}
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <h4 className="font-bold">{screenshot.title}</h4>
                <p className="text-sm">{screenshot.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            className="bg-secondary hover:bg-purple-600 text-secondary-foreground px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 glow-effect"
            data-testid="button-view-more"
          >
            <Images className="w-5 h-5 mr-2" />
            View More Screenshots
          </Button>
        </div>
      </div>
    </section>
  );
}
