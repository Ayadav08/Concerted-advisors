import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "What does Concerted Advisor build?",
  "Tell me about Cloud Drive",
  "How does AI work in Moodle LMS?",
  "Do you have any open roles?",
];

const INITIAL: Msg = {
  role: "assistant",
  content:
    "Hi 👋 I'm **Ada**, the Concerted Advisor AI assistant. Ask me about our Moodle LMS, Cloud Drive, Tally Automation, careers, or how to start a project.",
};

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([INITIAL]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  async function send(text: string) {
    const value = text.trim();
    if (!value || loading) return;
    const next = [...messages, { role: "user" as const, content: value }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: res.statusText }));
        const msg =
          res.status === 429
            ? "I'm getting a lot of questions right now — please try again in a moment."
            : res.status === 402
              ? "Our AI credits are exhausted. Please email info@concertedadvisor.com."
              : `Something went wrong: ${err.error ?? res.statusText}`;
        setMessages((m) => [...m, { role: "assistant", content: msg }]);
      } else {
        const data = (await res.json()) as { reply: string };
        setMessages((m) => [...m, { role: "assistant", content: data.reply }]);
      }
    } catch (e) {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: "Network issue. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Launcher */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open chat"}
        className="fixed bottom-6 right-6 z-[60] h-14 w-14 rounded-full text-primary-foreground shadow-glow grid place-items-center transition-transform duration-300 hover:scale-110"
        style={{ background: "var(--gradient-primary)" }}
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        {!open && (
          <span className="absolute inset-0 rounded-full ring-2 ring-primary/40 animate-ping" />
        )}
      </button>

      {/* Panel */}
      {open && (
        <div className="fixed bottom-24 right-4 z-[60] w-[min(94vw,380px)] h-[min(78vh,560px)] rounded-3xl border border-border bg-card/95 backdrop-blur-xl shadow-elegant flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="flex items-center gap-3 border-b border-border p-4">
            <div
              className="h-9 w-9 rounded-xl grid place-items-center text-primary-foreground"
              style={{ background: "var(--gradient-primary)" }}
            >
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-display text-sm">Ada · AI Assistant</div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                Concerted Advisor
              </div>
            </div>
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={
                    m.role === "user"
                      ? "max-w-[85%] rounded-2xl rounded-br-sm px-3.5 py-2 text-sm text-primary-foreground"
                      : "max-w-[90%] text-sm text-foreground/90 leading-relaxed"
                  }
                  style={
                    m.role === "user"
                      ? { background: "var(--gradient-primary)" }
                      : undefined
                  }
                  dangerouslySetInnerHTML={{ __html: renderMarkdown(m.content) }}
                />
              </div>
            ))}
            {loading && (
              <div className="flex gap-1.5 items-center text-muted-foreground text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-primary-glow animate-bounce" />
                <span
                  className="h-1.5 w-1.5 rounded-full bg-primary-glow animate-bounce"
                  style={{ animationDelay: "120ms" }}
                />
                <span
                  className="h-1.5 w-1.5 rounded-full bg-primary-glow animate-bounce"
                  style={{ animationDelay: "240ms" }}
                />
                <span className="ml-2">Ada is thinking…</span>
              </div>
            )}
            {messages.length === 1 && !loading && (
              <div className="pt-2 flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="text-xs rounded-full border border-border px-3 py-1.5 text-muted-foreground hover:text-foreground hover:border-primary/40 transition"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="border-t border-border p-3 flex items-end gap-2"
          >
            <textarea
              ref={inputRef}
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
              placeholder="Ask about our solutions, careers…"
              className="flex-1 resize-none rounded-2xl border border-border bg-background/50 px-3 py-2 text-sm outline-none focus:border-primary/40 max-h-32"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="h-10 w-10 shrink-0 rounded-full grid place-items-center text-primary-foreground disabled:opacity-40 transition"
              style={{ background: "var(--gradient-primary)" }}
              aria-label="Send"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

// Minimal, safe markdown → HTML for chat (bold, italic, code, lists, links, line breaks)
function renderMarkdown(src: string): string {
  const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  let out = esc(src);
  out = out.replace(/`([^`]+)`/g, '<code class="rounded bg-muted px-1 py-0.5 text-[0.85em]">$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  out = out.replace(
    /\[([^\]]+)\]\((https?:[^)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener" class="text-primary-glow underline">$1</a>',
  );
  // Bullet lists
  out = out.replace(/(?:^|\n)((?:[-*] .+(?:\n|$))+)/g, (_m, block: string) => {
    const items = block
      .trim()
      .split(/\n/)
      .map((l) => `<li>${l.replace(/^[-*]\s+/, "")}</li>`)
      .join("");
    return `\n<ul class="list-disc ml-5 space-y-1 my-2">${items}</ul>`;
  });
  out = out.replace(/\n{2,}/g, "</p><p class='mt-2'>");
  out = out.replace(/\n/g, "<br/>");
  return `<p>${out}</p>`;
}
