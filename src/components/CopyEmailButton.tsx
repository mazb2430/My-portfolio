import { useEffect, useRef, useState } from "react";

// Kept out of the page's text so it is never shown and harder for scrapers to read.
const EMAIL_PARTS = ["malek.zbadi", "gmail.com"] as const;
const getEmail = () => EMAIL_PARTS.join("@");

type Status = "idle" | "copied" | "error";

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}

export function CopyEmailButton() {
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const onClick = async () => {
    const ok = await copyText(getEmail());
    setStatus(ok ? "copied" : "error");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 3000);
  };

  const copied = status === "copied";

  return (
    <div className="no-print relative mt-10 flex flex-col items-start gap-4">
      <button
        type="button"
        onClick={onClick}
        aria-describedby="copy-email-status"
        className={`group inline-flex items-center gap-3 rounded-xl px-7 py-4 text-base font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:brightness-110 ${
          copied
            ? "bg-linear-to-r from-emerald-500 to-teal-600 shadow-emerald-500/30"
            : "bg-linear-to-r from-cyan-500 to-blue-600 shadow-cyan-500/25 hover:shadow-cyan-500/40"
        }`}
      >
        <span className="relative h-5 w-5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`absolute inset-0 h-5 w-5 transition-all duration-300 ${copied ? "scale-50 opacity-0" : "scale-100 opacity-100"}`}
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`absolute inset-0 h-5 w-5 transition-all duration-300 ${copied ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
            aria-hidden="true"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
        <span>{copied ? "Email copied!" : "Copy my email address"}</span>
      </button>
      <p
        id="copy-email-status"
        role="status"
        aria-live="polite"
        className={`text-sm font-medium transition-opacity duration-300 ${
          status === "idle" ? "text-slate-500" : copied ? "text-emerald-300" : "text-rose-300"
        }`}
      >
        {status === "idle" && "One click copies it — just paste it into your email app."}
        {copied && "It's on your clipboard. Paste it into your email app to write to me."}
        {status === "error" && "Couldn't copy automatically. Please try again."}
      </p>
    </div>
  );
}
