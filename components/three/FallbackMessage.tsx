export function FallbackMessage() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-600/20 to-purple-600/20">
      <p className="text-lg text-muted-foreground">
        Loading visualization...
      </p>
    </div>
  );
}