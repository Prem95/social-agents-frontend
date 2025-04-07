export function HeroStats() {
  return (
    <div className="flex items-center gap-8 border-y py-4">
      <div>
        <div className="text-2xl font-bold">50k+</div>
        <div className="text-sm text-muted-foreground">Active Users</div>
      </div>
      <div>
        <div className="text-2xl font-bold">2M+</div>
        <div className="text-sm text-muted-foreground">Tweets Posted</div>
      </div>
      <div>
        <div className="text-2xl font-bold">98%</div>
        <div className="text-sm text-muted-foreground">Satisfaction</div>
      </div>
    </div>
  );
}