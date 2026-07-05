export default function TypingIndicator() {
    return (
      <div className="flex justify-start">
        <div className="rounded-3xl rounded-bl-md border bg-background px-5 py-4 shadow-sm">
          <div className="flex gap-2">
            <span className="h-2 w-2 animate-bounce rounded-full bg-violet-500 [animation-delay:-0.3s]" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-violet-500 [animation-delay:-0.15s]" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-violet-500" />
          </div>
        </div>
      </div>
    );
  }