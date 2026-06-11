const TypingIndicator = () => {
  return (
    <div className="max-w-[85%] rounded-2xl bg-white/10 p-4">
      <div className="flex gap-2">
        <div className="h-2 w-2 animate-bounce rounded-full bg-cyan-400" />

        <div
          className="h-2 w-2 animate-bounce rounded-full bg-cyan-400"
          style={{ animationDelay: "0.15s" }}
        />

        <div
          className="h-2 w-2 animate-bounce rounded-full bg-cyan-400"
          style={{ animationDelay: "0.3s" }}
        />
      </div>
    </div>
  );
};

export default TypingIndicator;