import { Button } from "@/components/ui/button";

const footerSections = [
  {
    title: "Game",
    links: [
      { name: "Download", href: "#" },
      { name: "System Requirements", href: "#" },
      { name: "Release Notes", href: "#" },
      { name: "Game Guide", href: "#" }
    ]
  },
  {
    title: "Community",
    links: [
      { name: "Forums", href: "#" },
      { name: "Discord Server", href: "#" },
      { name: "Esports", href: "#" },
      { name: "Leaderboards", href: "#" }
    ]
  },
  {
    title: "Support",
    links: [
      { name: "Help Center", href: "#" },
      { name: "Contact Us", href: "#" },
      { name: "Bug Reports", href: "#" },
      { name: "Privacy Policy", href: "#" }
    ]
  }
];

const socialLinks = [
  { name: "Twitter", icon: "twitter", href: "#" },
  { name: "Discord", icon: "discord", href: "#" },
  { name: "YouTube", icon: "youtube", href: "#" },
  { name: "Twitch", icon: "twitch", href: "#" }
];

export function Footer() {
  return (
    <footer id="contact" className="bg-card py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-3xl font-gaming font-bold gaming-gradient bg-clip-text text-transparent">
                NEXUS
              </span>
            </div>
            <p className="text-muted-foreground">
              The ultimate gaming experience awaits. Join the revolution and become a legend.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a 
                  key={social.name}
                  href={social.href}
                  className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  data-testid={`link-${social.name.toLowerCase()}`}
                >
                  <span className="sr-only">{social.name}</span>
                  <div className="w-5 h-5 bg-current rounded" />
                </a>
              ))}
            </div>
          </div>
          
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="font-bold text-foreground mb-4">{section.title}</h4>
              <ul className="space-y-2 text-muted-foreground">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a 
                      href={link.href}
                      className="hover:text-primary transition-colors duration-300"
                      data-testid={`link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="border-t border-border mt-12 pt-8 text-center text-muted-foreground">
          <p>&copy; 2024 Nexus Warriors. All rights reserved. Made with ❤️ for gamers worldwide.</p>
        </div>
      </div>
    </footer>
  );
}
