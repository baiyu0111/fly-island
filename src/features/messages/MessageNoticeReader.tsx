import type { MouseEventHandler, PointerEventHandler } from "react";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "../../i18n";
import { MessageSourceIcon } from "./MessageSourceIcon";
import { noticeText, type MessagePreview } from "./messagePreview";
import "./MessageNoticeReader.css";

type DragHandlers = {
  onPointerDown: PointerEventHandler<HTMLElement>;
  onPointerMove: PointerEventHandler<HTMLElement>;
  onPointerUp: PointerEventHandler<HTMLElement>;
  onPointerCancel: PointerEventHandler<HTMLElement>;
};

/**
 * The adaptive message preview on the collapsed island: the sender with an open button, then the
 * whole text, wrapped and scrolling past the island's limit. The source icon can move the window;
 * the sender and the text are for reading, selecting and Ctrl+C (#83), so pressing in them neither
 * drags nor opens. `scrolls` adds the fade that says there is more below.
 */
export function MessageNoticeReader({ preview, scrolls, drag, onOpen, onOpenIcon, onRetry }: {
  preview: MessagePreview;
  scrolls: boolean;
  drag: DragHandlers;
  onOpen: () => void;
  onOpenIcon: MouseEventHandler<HTMLButtonElement>;
  onRetry?: () => void;
}) {
  const t = useTranslation();
  const { sender, body } = noticeText(preview, t.messages);
  const source = t.messages.sourceLabels[preview.source];
  const openLabel = t.messages.noticeOpen(source);
  const icon = <MessageSourceIcon source={preview.source} icon={preview.pluginIcon} size={16} />;
  return (
    <div className="message-notice" role="status" aria-live="polite" aria-label={t.messages.noticeReader(sender)}>
      <div className="message-notice__header">
        {preview.source === "qq" || preview.source === "wechat" ? (
          <button className="message-notice__drag message-notice__source" type="button" {...drag}
            aria-label={openLabel} title={openLabel} onClick={onOpenIcon}>{icon}</button>
        ) : <span className="message-notice__drag" {...drag}>{icon}</span>}
        <strong className="message-notice__sender">{sender}</strong>
        <button className="message-notice__open" type="button" aria-label={openLabel} title={openLabel}
          onPointerDown={(event) => event.stopPropagation()} onClick={(event) => { event.stopPropagation(); onOpen(); }}>
          <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>
      <div className={`message-notice__body${scrolls ? " message-notice__body--scrolls" : ""}`} data-window-drag="false" tabIndex={0}>
        {body}
        {preview.detailLoading && <p className="message-notice__status">{t.mail.loading}</p>}
        {preview.detailError && <p className="message-notice__status" role="alert">{preview.detailError} <button className="message-action" type="button" onClick={onRetry}>{t.common.retry}</button></p>}
      </div>
    </div>
  );
}
