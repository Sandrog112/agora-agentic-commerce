"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import type { ChatMessage, Screenshot } from "@/content/types";
import { fmt, t } from "@/i18n";
import { AssistantText, ChatFrame, ProductRow, ToolRow, UserBubble } from "./ChatParts";

type ChatScreenProps = {
  title: string;
  subtitle?: string;
  badge?: ReactNode;
  tone?: "neutral" | "muted" | "accent";
  /** Where tool calls come from: drives the tool icon. */
  source: "web" | "agora";
  prompt?: string;
  messages: ChatMessage[];
  /** When set, a real screenshot replaces the mock (see content/scenarios.ts). */
  screenshot?: Screenshot;
  className?: string;
};

/**
 * A static chat screen: user prompt, tool calls, product cards, assistant reply.
 * Messages fade in one after another whenever the screen mounts (e.g. on tab change).
 */
export function ChatScreen({ title, subtitle, badge, tone, source, prompt, messages, screenshot, className }: ChatScreenProps) {
  if (screenshot) {
    return (
      <ChatFrame title={title} subtitle={subtitle} badge={badge} tone={tone} className={className}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={screenshot.src}
          alt={screenshot.alt || fmt(t.chat.screenshotOf, { label: title })}
          width={screenshot.width}
          height={screenshot.height}
          className="h-auto w-full"
        />
      </ChatFrame>
    );
  }

  const items: ReactNode[] = [];
  if (prompt) items.push(<UserBubble key="prompt">{prompt}</UserBubble>);
  messages.forEach((m, i) => {
    const key = `m${i}`;
    if (m.kind === "user") items.push(<UserBubble key={key}>{m.text}</UserBubble>);
    else if (m.kind === "assistant")
      items.push(
        <AssistantText key={key} hedge={m.hedge}>
          {m.text}
        </AssistantText>,
      );
    else if (m.kind === "tool") items.push(<ToolRow key={key} label={m.label} detail={m.detail} state={m.state} source={source} />);
    else items.push(<ProductRow key={key} productIds={m.productIds} columns={m.productIds.length >= 3 ? 3 : 2} />);
  });

  return (
    <ChatFrame title={title} subtitle={subtitle} badge={badge} tone={tone} className={className} bodyClassName="p-4 sm:p-5">
      <div className="flex flex-col gap-3.5">
        {items.map((node, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {node}
          </motion.div>
        ))}
      </div>
    </ChatFrame>
  );
}
