import { Bot, Zap, Shield } from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "AI-Powered",
    description: "Smart agents that match your voice",
    color: "from-blue-500/20 to-blue-500/10"
  },
  {
    icon: Zap,
    title: "Automated",
    description: "24/7 engagement & growth",
    color: "from-amber-500/20 to-amber-500/10"
  },
  {
    icon: Shield,
    title: "Secure",
    description: "Enterprise-grade protection",
    color: "from-emerald-500/20 to-emerald-500/10"
  }
];

export function HeroFeatures() {
  return (
    <div className="grid gap-6 pt-8 sm:grid-cols-3">
      {features.map((feature, i) => (
        <div 
          key={i} 
          className="group relative overflow-hidden rounded-lg border bg-background p-3 transition-all hover:shadow-lg"
        >
          <div className="absolute inset-0 -z-10 bg-gradient-to-br opacity-0 transition-opacity group-hover:opacity-100">
            <div className={`absolute inset-0 bg-gradient-to-br ${feature.color}`} />
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="rounded-lg bg-primary/10 p-2 transition-colors group-hover:bg-primary/20">
              <feature.icon className="h-5 w-5 animate-float" />
            </div>
            <div className="text-left">
              <h3 className="font-medium">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}