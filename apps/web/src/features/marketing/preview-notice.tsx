"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CalendarDays } from "lucide-react";

const notices = {
  signin: {
    title: "Sign-in coming soon",
    description: "Google sign-in will be available in a future update.",
  },
  privacy: {
    title: "Privacy policy coming soon",
    description: "The privacy policy will be available before launch.",
  },
  terms: {
    title: "Terms of service coming soon",
    description: "The terms of service will be available before launch.",
  },
};

type Notice = keyof typeof notices;
const NoticeContext = createContext<((notice: Notice) => void) | null>(null);

export function PreviewNoticeProvider({ children }: { children: ReactNode }) {
  const [notice, setNotice] = useState<Notice | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (notice) dialogRef.current?.showModal();
  }, [notice]);

  const content = notices[notice ?? "signin"];

  return (
    <NoticeContext.Provider value={setNotice}>
      {children}
      <dialog
        ref={dialogRef}
        className="preview-notice"
        aria-labelledby="preview-notice-title"
        aria-describedby="preview-notice-description"
        onClose={() => setNotice(null)}
      >
        <div className="notice-content">
          <span className="notice-icon" aria-hidden="true">
            <CalendarDays size={24} strokeWidth={1.75} />
          </span>
          <h2 id="preview-notice-title">{content.title}</h2>
          <p id="preview-notice-description">{content.description}</p>
          <button
            className="marketing-button marketing-button--primary"
            type="button"
            onClick={() => dialogRef.current?.close()}
          >
            Got it
          </button>
        </div>
      </dialog>
    </NoticeContext.Provider>
  );
}

export function PreviewButton({
  children,
  className = "",
  variant = "primary",
  notice = "signin",
}: {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "light" | "text";
  notice?: Notice;
}) {
  const openNotice = useContext(NoticeContext);

  if (!openNotice) {
    throw new Error("PreviewButton requires PreviewNoticeProvider.");
  }

  return (
    <button
      className={`marketing-button marketing-button--${variant} ${className}`}
      type="button"
      onClick={() => openNotice(notice)}
    >
      {children}
    </button>
  );
}
