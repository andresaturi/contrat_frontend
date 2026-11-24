export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/70 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">

        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-[var(--cor-primaria)] animate-bounce" />
          <div
            className="w-3 h-3 rounded-full bg-[var(--cor-primaria)] animate-bounce"
            style={{ animationDelay: "0.15s" }}
          />
          <div
            className="w-3 h-3 rounded-full bg-[var(--cor-primaria)] animate-bounce"
            style={{ animationDelay: "0.3s" }}
          />
        </div>        

      </div>
    </div>
  );
}