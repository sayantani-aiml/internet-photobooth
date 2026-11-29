"use client";

import { useEffect, useRef } from "react";
import type { RefObject } from "react";

export type StickerType =
  | "hearts"
  | "doubleHeart"
  | "stars"
  | "glitter"
  | "ribbon"
  | "bow"
  | "flowers"
  | "daisy"
  | "tulip"
  | "cherries"
  | "strawberry"
  | "butterfly"
  | "moon"
  | "doodles"
  | "camera"
  | "clover"
  | "custom";

export type Sticker = {
  id: number;
  type: StickerType;
  symbol: string;
  imageUrl?: string;
  x: number;
  y: number;
  size: number;
  rotation?: number;
};

type StickerEditorProps = {
  stickers: Sticker[];
  selectedStickerId: number | null;

  stripRef: RefObject<HTMLDivElement | null>;

  onSelect: (id: number) => void;

  onMove: (
    id: number,
    x: number,
    y: number
  ) => void;

  onResize?: (
    id: number,
    size: number
  ) => void;

  onRotate?: (
    id: number,
    rotation: number
  ) => void;

  onDelete: (id: number) => void;

  isExporting?: boolean;
};

export default function StickerEditor({
  stickers,
  selectedStickerId,
  stripRef,
  onSelect,
  onMove,
  onResize,
  onRotate,
  onDelete,
  isExporting = false,
}: StickerEditorProps) {
  const draggingId = useRef<number | null>(null);

  const pointerOffset = useRef({
    x: 0,
    y: 0,
  });

  const resizingRef = useRef<{
    id: number;
    startX: number;
    startY: number;
    startSize: number;
  } | null>(null);

  const rotatingRef = useRef<{
    id: number;
    startAngle: number;
    startRotation: number;
    centerX: number;
    centerY: number;
  } | null>(null);

  const rotateCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      if (rotateCleanupRef.current) {
        rotateCleanupRef.current();
      }
    };
  }, []);

  const handlePointerDown = (
    event: React.PointerEvent<HTMLDivElement>,
    sticker: Sticker
  ) => {
    // If resizing or rotating is active, do not initiate move
    if (resizingRef.current || rotatingRef.current) return;

    event.stopPropagation();

    const strip = stripRef.current;
    if (!strip) return;

    onSelect(sticker.id);

    const rect = strip.getBoundingClientRect();

    // Current sticker center in pixels
    const stickerCenterX =
      rect.left + (sticker.x / 100) * rect.width;

    const stickerCenterY =
      rect.top + (sticker.y / 100) * rect.height;

    // Remember exactly where inside the sticker the user grabbed it
    pointerOffset.current = {
      x: event.clientX - stickerCenterX,
      y: event.clientY - stickerCenterY,
    };

    draggingId.current = sticker.id;

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (
    event: React.PointerEvent<HTMLDivElement>,
    sticker: Sticker
  ) => {
    if (draggingId.current !== sticker.id) {
      return;
    }

    const strip = stripRef.current;
    if (!strip) return;

    const rect = strip.getBoundingClientRect();

    const centerX = event.clientX - pointerOffset.current.x;
    const centerY = event.clientY - pointerOffset.current.y;

    // Convert pixels → percentage
    let x = ((centerX - rect.left) / rect.width) * 100;
    let y = ((centerY - rect.top) / rect.height) * 100;

    // Keep sticker inside the strip
    x = Math.max(2, Math.min(98, x));
    y = Math.max(2, Math.min(98, y));

    onMove(sticker.id, x, y);
  };

  const handlePointerUp = (
    event: React.PointerEvent<HTMLDivElement>,
    sticker: Sticker
  ) => {
    if (draggingId.current !== sticker.id) {
      return;
    }

    draggingId.current = null;

    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      // Pointer capture may already be released
    }
  };

  /* --------------------------------
     RESIZE HANDLE POINTER HANDLERS
  -------------------------------- */

  const handleResizePointerDown = (
    event: React.PointerEvent<HTMLDivElement>,
    sticker: Sticker
  ) => {
    event.stopPropagation();
    onSelect(sticker.id);

    resizingRef.current = {
      id: sticker.id,
      startX: event.clientX,
      startY: event.clientY,
      startSize: sticker.size,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handleResizePointerMove = (
    event: React.PointerEvent<HTMLDivElement>,
    sticker: Sticker
  ) => {
    event.stopPropagation();

    if (!resizingRef.current || resizingRef.current.id !== sticker.id) {
      return;
    }

    const { startX, startY, startSize } = resizingRef.current;
    const deltaX = event.clientX - startX;
    const deltaY = event.clientY - startY;

    // Diagonal delta: moving right and down increases size, moving left and up decreases
    const delta = (deltaX + deltaY) * 0.5;
    const newSize = Math.max(14, Math.min(100, Math.round(startSize + delta)));

    if (onResize) {
      onResize(sticker.id, newSize);
    }
  };

  const handleResizePointerUp = (
    event: React.PointerEvent<HTMLDivElement>,
    sticker: Sticker
  ) => {
    event.stopPropagation();

    if (resizingRef.current?.id === sticker.id) {
      resizingRef.current = null;
      try {
        event.currentTarget.releasePointerCapture(event.pointerId);
      } catch {
        // Ignored
      }
    }
  };

  /* --------------------------------
     ROTATE HANDLE POINTER HANDLERS
  -------------------------------- */

  const handleRotatePointerDown = (
    event: React.PointerEvent<HTMLDivElement>,
    sticker: Sticker
  ) => {
    event.stopPropagation();
    event.preventDefault();
    onSelect(sticker.id);

    const parent = event.currentTarget.parentElement;
    if (!parent) return;

    const rect = parent.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const startPointerAngle =
      Math.atan2(event.clientY - centerY, event.clientX - centerX) *
      (180 / Math.PI);
    const startRotation = sticker.rotation ?? 0;

    rotatingRef.current = {
      id: sticker.id,
      startAngle: startPointerAngle,
      startRotation,
      centerX,
      centerY,
    };

    if (rotateCleanupRef.current) {
      rotateCleanupRef.current();
    }

    const handlePointerMove = (e: PointerEvent) => {
      if (!rotatingRef.current || rotatingRef.current.id !== sticker.id) {
        return;
      }
      e.stopPropagation();

      const { centerX: cx, centerY: cy, startAngle, startRotation: sr } =
        rotatingRef.current;
      const currentPointerAngle =
        Math.atan2(e.clientY - cy, e.clientX - cx) * (180 / Math.PI);
      const delta = currentPointerAngle - startAngle;
      let newRotation = Math.round((sr + delta) % 360);
      if (newRotation < 0) newRotation += 360;

      if (onRotate) {
        onRotate(sticker.id, newRotation);
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      e.stopPropagation();
      if (rotateCleanupRef.current) {
        rotateCleanupRef.current();
      }
    };

    const cleanup = () => {
      rotatingRef.current = null;
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      rotateCleanupRef.current = null;
    };

    rotateCleanupRef.current = cleanup;

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
  };

  return (
    <>
      {stickers.map((sticker) => {
        const selected = sticker.id === selectedStickerId;
        const showControls = selected && !isExporting;

        return (
          <div
            key={sticker.id}
            className="placed-sticker"
            onPointerDown={(event) =>
              handlePointerDown(event, sticker)
            }
            onPointerMove={(event) =>
              handlePointerMove(event, sticker)
            }
            onPointerUp={(event) =>
              handlePointerUp(event, sticker)
            }
            onPointerCancel={(event) =>
              handlePointerUp(event, sticker)
            }
            style={{
              position: "absolute",
              left: `${sticker.x}%`,
              top: `${sticker.y}%`,
              transform: `translate(-50%, -50%) rotate(${sticker.rotation ?? 0}deg)`,
              fontSize: `${sticker.size}px`,
              lineHeight: 1,
              zIndex: selected ? 100 : 20,
              cursor: "grab",
              userSelect: "none",
              WebkitUserSelect: "none",
              touchAction: "none",
              outline: showControls
                ? "2px dashed #E274AC"
                : "none",
              outlineOffset: "6px",
              willChange: "left, top, transform",
            }}
          >
            {sticker.imageUrl ? (
              <img
                src={sticker.imageUrl}
                alt="Custom sticker"
                draggable={false}
                style={{
                  width: `${sticker.size * 1.8}px`,
                  height: "auto",
                  objectFit: "contain",
                  pointerEvents: "none",
                  display: "block",
                }}
              />
            ) : (
              sticker.symbol
            )}

            {showControls && (
              <>
                {/* Rotate Handle (top-center with tiny stem) */}
                <div
                  className="sticker-rotate-handle"
                  data-export-ignore="true"
                  onPointerDown={(event) =>
                    handleRotatePointerDown(event, sticker)
                  }
                  role="button"
                  aria-label="Rotate sticker"
                  title="Drag to rotate sticker"
                >
                  ↻
                </div>

                {/* Delete Button (top-right) */}
                <button
                  type="button"
                  className="sticker-delete-button"
                  data-export-ignore="true"
                  onPointerDown={(event) => {
                    event.stopPropagation();
                  }}
                  onClick={(event) => {
                    event.stopPropagation();
                    onDelete(sticker.id);
                  }}
                  aria-label="Delete sticker"
                  title="Delete sticker"
                  style={{
                    position: "absolute",
                    top: "-12px",
                    right: "-18px",
                    width: "22px",
                    height: "22px",
                    borderRadius: "50%",
                    border: "1.5px solid var(--s-border)",
                    background: "var(--s-paper)",
                    color: "var(--s-text)",
                    fontSize: "13px",
                    fontWeight: "bold",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    boxShadow: "0 3px 8px rgba(0,0,0,.15)",
                    zIndex: 220,
                    lineHeight: 1,
                    padding: 0,
                  }}
                >
                  ×
                </button>

                {/* Diagonal Resize Handle (bottom-right) */}
                <div
                  className="sticker-resize-handle"
                  data-export-ignore="true"
                  onPointerDown={(event) =>
                    handleResizePointerDown(event, sticker)
                  }
                  onPointerMove={(event) =>
                    handleResizePointerMove(event, sticker)
                  }
                  onPointerUp={(event) =>
                    handleResizePointerUp(event, sticker)
                  }
                  onPointerCancel={(event) =>
                    handleResizePointerUp(event, sticker)
                  }
                  role="slider"
                  aria-label="Resize sticker"
                  aria-valuenow={sticker.size}
                  aria-valuemin={14}
                  aria-valuemax={100}
                  title="Pull diagonally to resize sticker"
                >
                  <svg
                    viewBox="0 0 16 16"
                    width="11"
                    height="11"
                    aria-hidden="true"
                    style={{ pointerEvents: "none" }}
                  >
                    <path
                      d="M12 9 L12 12 L9 12 M12 12 L8 8 M4 7 L4 4 L7 4 M4 4 L8 8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </>
            )}
          </div>
        );
      })}
    </>
  );
}