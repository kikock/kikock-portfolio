import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  Download,
  Eraser,
  Highlighter,
  Pen,
  Trash2,
  Undo2,
} from "lucide-react";
import clsx from "clsx";

import WindowWrapper from "#hoc/WindowWrapper";
import { WindowControls } from "#components";
import { useTranslation } from "#i18n/index";

type Tool = "pen" | "highlighter" | "eraser";

const COLORS = [
  "#111827",
  "#ef4444",
  "#2563eb",
  "#16a34a",
  "#f59e0b",
  "#9333ea",
];

const WIDTHS = [2, 5, 10];
const MAX_HISTORY = 30;

const Whiteboard = () => {
  const { t } = useTranslation();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const historyRef = useRef<ImageData[]>([]);

  const [tool, setTool] = useState<Tool>("pen");
  const [color, setColor] = useState(COLORS[0]);
  const [lineWidth, setLineWidth] = useState(WIDTHS[1]);
  const [canUndo, setCanUndo] = useState(false);

  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    // 使用 clientWidth/clientHeight 而非 getBoundingClientRect()，
    // 避免 WindowWrapper 打开动画的 transform: scale() 导致画布缓冲区被缩成锯齿尺寸
    const cssWidth = container.clientWidth;
    const cssHeight = container.clientHeight;
    if (cssWidth === 0 || cssHeight === 0) return;

    const dpr = window.devicePixelRatio || 1;
    const targetW = Math.round(cssWidth * dpr);
    const targetH = Math.round(cssHeight * dpr);
    if (canvas.width === targetW && canvas.height === targetH) return;

    const ctx = canvas.getContext("2d");
    const snapshot =
      canvas.width > 0 && canvas.height > 0 && ctx
        ? ctx.getImageData(0, 0, canvas.width, canvas.height)
        : null;

    canvas.width = targetW;
    canvas.height = targetH;

    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, cssWidth, cssHeight);
      if (snapshot) {
        ctx.putImageData(snapshot, 0, 0);
      }
    }
  }, []);

  useEffect(() => {
    syncCanvasSize();
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(syncCanvasSize);
    observer.observe(container);
    return () => observer.disconnect();
  }, [syncCanvasSize]);

  const pushSnapshot = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || canvas.width === 0 || canvas.height === 0) return;
    const snap = ctx.getImageData(0, 0, canvas.width, canvas.height);
    historyRef.current = [...historyRef.current.slice(-(MAX_HISTORY - 1)), snap];
    setCanUndo(true);
  };

  const getPoint = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const canvas = e.currentTarget;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.clientWidth,
      y: ((e.clientY - rect.top) / rect.height) * canvas.clientHeight,
    };
  };

  const applyStrokeStyle = (ctx: CanvasRenderingContext2D) => {
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (tool === "eraser") {
      ctx.globalAlpha = 1;
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = lineWidth * 3;
    } else if (tool === "highlighter") {
      ctx.globalAlpha = 0.28;
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth * 3;
    } else {
      ctx.globalAlpha = 1;
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
    }
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.stopPropagation();
    syncCanvasSize();
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    pushSnapshot();
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pt = getPoint(e);
    lastPointRef.current = pt;

    applyStrokeStyle(ctx);
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    ctx.lineTo(pt.x + 0.01, pt.y + 0.01);
    ctx.stroke();
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !lastPointRef.current) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;

    const pt = getPoint(e);
    applyStrokeStyle(ctx);
    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    lastPointRef.current = pt;
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
    lastPointRef.current = null;
  };

  const handleUndo = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const last = historyRef.current.pop();
    if (!canvas || !ctx || !last) return;
    ctx.putImageData(last, 0, 0);
    setCanUndo(historyRef.current.length > 0);
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    pushSnapshot();
    const dpr = window.devicePixelRatio || 1;
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width / dpr, canvas.height / dpr);
  };

  const handleExport = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "kikock-whiteboard.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <>
      <div id="window-header">
        <WindowControls target="whiteboard" />
        <h2>{t("whiteboard.title")}</h2>

        <div className="toolbar-group">
          <button
            type="button"
            onClick={handleUndo}
            disabled={!canUndo}
            title={t("whiteboard.undo")}
            aria-label={t("whiteboard.undo")}
            className="disabled:opacity-35"
          >
            <Undo2 className="icon" />
          </button>
          <button
            type="button"
            onClick={handleClear}
            title={t("whiteboard.clear")}
            aria-label={t("whiteboard.clear")}
          >
            <Trash2 className="icon" />
          </button>
          <button
            type="button"
            onClick={handleExport}
            title={t("whiteboard.export")}
            aria-label={t("whiteboard.export")}
          >
            <Download className="icon" />
          </button>
        </div>
      </div>

      <div className="whiteboard-body">
        <div className="whiteboard-toolbar" role="toolbar" aria-label={t("whiteboard.hint")}>
          <div className="tool-group">
            <button
              type="button"
              className={clsx(tool === "pen" && "selected")}
              onClick={() => setTool("pen")}
              title={t("whiteboard.pen")}
              aria-label={t("whiteboard.pen")}
            >
              <Pen size={15} />
            </button>
            <button
              type="button"
              className={clsx(tool === "highlighter" && "selected")}
              onClick={() => setTool("highlighter")}
              title={t("whiteboard.highlighter")}
              aria-label={t("whiteboard.highlighter")}
            >
              <Highlighter size={15} />
            </button>
            <button
              type="button"
              className={clsx(tool === "eraser" && "selected")}
              onClick={() => setTool("eraser")}
              title={t("whiteboard.eraser")}
              aria-label={t("whiteboard.eraser")}
            >
              <Eraser size={15} />
            </button>
          </div>

          <span className="divider" aria-hidden="true" />

          <div className="color-group">
            {COLORS.map((c) => (
              <button
                key={c}
                type="button"
                className={clsx(
                  "color-dot",
                  tool !== "eraser" && color === c && "selected"
                )}
                style={{ backgroundColor: c }}
                onClick={() => {
                  setColor(c);
                  if (tool === "eraser") setTool("pen");
                }}
                aria-label={c}
              />
            ))}
          </div>

          <span className="divider" aria-hidden="true" />

          <div className="width-group">
            {WIDTHS.map((w) => (
              <button
                key={w}
                type="button"
                className={clsx("width-btn", lineWidth === w && "selected")}
                onClick={() => setLineWidth(w)}
                aria-label={`${w}px`}
              >
                <span
                  className="dot"
                  style={{ width: w + 3, height: w + 3 }}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="whiteboard-canvas-wrap" ref={containerRef}>
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          />
        </div>
      </div>
    </>
  );
};

const WhiteboardWindow = WindowWrapper(Whiteboard, "whiteboard");

export default WhiteboardWindow;
