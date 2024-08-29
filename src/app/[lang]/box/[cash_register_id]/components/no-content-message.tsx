export function NoContentessage({ children }: { children?: string }) {
  return (
    <div className="w-full text-muted-foreground gap-1 flex-col h-[400px] flex justify-center items-center">
      <p className="text-sm">{children}</p>
    </div>
  );
}
