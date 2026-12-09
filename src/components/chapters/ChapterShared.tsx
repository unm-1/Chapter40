import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useMemo,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';
import { Feather, RotateCcw } from 'lucide-react';

interface ChapterHeaderProps {
  folio: string;
  title: string;
  subtitle: string;
  icon?: ReactNode;
  dark?: boolean;
  titleClassName?: string;
}

export function ChapterHeader({
  folio,
  title,
  subtitle,
  icon,
  dark = false,
  titleClassName = 'text-3xl sm:text-4xl',
}: ChapterHeaderProps) {
  return (
    <header className="mb-7 pb-5 border-b border-[#d8cab0]/80">
      <div className="flex items-center gap-2.5 text-[11px] font-code tracking-[0.18em] uppercase text-[#9a7b46] mb-2">
        {icon && <span className="shrink-0">{icon}</span>}
        <span>{folio}</span>
      </div>
      <h1
        className={`font-story ${titleClassName} font-bold tracking-tight text-balance ${
          dark ? 'text-[#f3ecdc]' : 'text-[#241e18]'
        }`}
      >
        {title}
      </h1>
      <p
        className={`mt-1.5 text-sm ${
          dark ? 'text-[#c2b8a3]' : 'text-[#6b5e4f]'
        }`}
      >
        {subtitle}
      </p>
    </header>
  );
}

function countTextChars(node: ReactNode): number {
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node).length;
  }
  if (Array.isArray(node)) {
    return node.reduce((acc, child) => acc + countTextChars(child), 0);
  }
  if (isValidElement(node)) {
    const props = node.props as { children?: ReactNode };
    return countTextChars(props.children);
  }
  return 0;
}

function sliceNodeText(
  node: ReactNode,
  budget: { remaining: number },
  showCursor: boolean
): ReactNode {
  if (typeof node === 'string' || typeof node === 'number') {
    const str = String(node);
    if (budget.remaining <= 0) return null;
    if (str.length <= budget.remaining) {
      budget.remaining -= str.length;
      return str;
    }
    const partial = str.slice(0, budget.remaining);
    budget.remaining = 0;
    return (
      <>
        {partial}
        {showCursor && (
          <span
            aria-hidden="true"
            className="inline-block w-[2px] h-[0.95em] bg-current align-middle ml-0.5 opacity-80"
          />
        )}
      </>
    );
  }

  if (Array.isArray(node)) {
    return node.map((child, idx) => {
      if (budget.remaining <= 0) return null;
      const sliced = sliceNodeText(child, budget, showCursor);
      if (isValidElement(sliced) && sliced.key == null) {
        return cloneElement(sliced as ReactElement, { key: idx });
      }
      return sliced;
    });
  }

  if (isValidElement(node)) {
    const props = node.props as { children?: ReactNode };
    if (props.children === undefined) {
      return budget.remaining > 0 ? node : null;
    }
    const nextChildren = Children.map(props.children, (child) =>
      budget.remaining > 0 ? sliceNodeText(child, budget, showCursor) : null
    );
    return cloneElement(node as ReactElement<{ children?: ReactNode }>, {
      children: nextChildren,
    });
  }

  return node;
}

interface GreyNoteProps {
  label?: string;
  children: ReactNode;
  dark?: boolean;
  tone?: 'neutral' | 'crimson';
}

export function GreyNote({
  label = "GREY'S ANNOTATION",
  children,
  dark = false,
  tone = 'neutral',
}: GreyNoteProps) {
  const totalChars = useMemo(() => countTextChars(children), [children]);
  const [visibleChars, setVisibleChars] = useState<number>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return totalChars;
    }
    return 0;
  });
  const [runKey, setRunKey] = useState(0);

  const isWriting = visibleChars < totalChars;

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVisibleChars(totalChars);
      return;
    }

    setVisibleChars(0);
    if (totalChars <= 0) return;

    // Deliberate quill handwriting pace: 1 character at a time (~14 chars/sec)
    const tickMs = totalChars > 110 ? 55 : 72;
    const timer = window.setInterval(() => {
      setVisibleChars((prev) => {
        const next = prev + 1;
        if (next >= totalChars) {
          window.clearInterval(timer);
          return totalChars;
        }
        return next;
      });
    }, tickMs);

    return () => window.clearInterval(timer);
  }, [totalChars, runKey]);

  const renderedChildren = useMemo(() => {
    if (!isWriting) return children;
    const budget = { remaining: visibleChars };
    return sliceNodeText(children, budget, true);
  }, [children, visibleChars, isWriting]);

  const containerClass = dark
    ? 'bg-[#2a2b26]/90 border-[#69685b] text-[#e7decb]'
    : tone === 'crimson'
    ? 'bg-[#f8ecea] border-[#d8b4ae] text-[#7a312a]'
    : 'bg-[#f3ead8]/80 border-[#d3c3a3] text-[#454f54]';

  const labelClass = dark
    ? 'text-[#cbb589]'
    : tone === 'crimson'
    ? 'text-[#8f3d35]'
    : 'text-[#736449]';

  return (
    <aside
      onClick={() => {
        if (isWriting) {
          setVisibleChars(totalChars);
        }
      }}
      className={`rounded-xl border px-4 py-3.5 transition-colors -rotate-[0.4deg] ${containerClass} ${
        isWriting ? 'cursor-pointer' : ''
      }`}
      title={isWriting ? '클릭하면 전체 내용을 바로 표시합니다' : undefined}
    >
      <div
        className={`flex items-center justify-between gap-2 mb-1 ${labelClass}`}
      >
        <div className="flex items-center gap-1.5 font-hand-en text-base sm:text-lg font-semibold leading-none">
          <Feather
            className={`w-3.5 h-3.5 shrink-0 ${isWriting ? 'animate-quill' : ''}`}
          />
          <span>{label}</span>
        </div>

        {!isWriting && totalChars > 0 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setRunKey((k) => k + 1);
            }}
            aria-label="필기 다시 보기"
            title="다시 적어보기"
            className="p-1 rounded opacity-55 hover:opacity-100 transition-opacity cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* Maintain accessible full text while writing visually */}
      <div className="font-hand text-xl sm:text-[23px] leading-[1.35] space-y-1 min-h-[1.75rem]">
        <span className="sr-only">{children}</span>
        <div aria-hidden="true">{renderedChildren}</div>
      </div>
    </aside>
  );
}
