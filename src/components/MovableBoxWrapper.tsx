import React, { useState, useRef } from 'react';
import { useMoveBoxes } from '../context/MoveBoxesContext';
import { Move, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, RotateCcw, Maximize2 } from 'lucide-react';

interface MovableBoxWrapperProps {
  id: string;
  label: string;
  children: React.ReactNode;
  className?: string;
  defaultWidth?: number;
  defaultHeight?: number;
}

export const MovableBoxWrapper: React.FC<MovableBoxWrapperProps> = ({
  id,
  label,
  children,
  className = '',
  defaultWidth = 320,
  defaultHeight = 145,
}) => {
  const { isMoveMode, boxStates, updateBoxPosition, setBoxPosition, setBoxSize, resetBoxState } = useMoveBoxes();

  const [isDragging, setIsDragging] = useState(false);
  const [resizingCorner, setResizingCorner] = useState<'se' | 'sw' | 'ne' | 'nw' | null>(null);

  const boxRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ x: number; y: number; width: number; height: number }>({
    x: 0,
    y: 0,
    width: defaultWidth,
    height: defaultHeight,
  });

  const currentState = boxStates[id] || { x: 0, y: 0, label };
  const currentWidth = currentState.width || defaultWidth;
  const currentHeight = currentState.height || defaultHeight;

  // Position Drag Handlers
  const handleMouseDownPos = (e: React.MouseEvent) => {
    if (!isMoveMode || resizingCorner) return;
    e.stopPropagation();
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX - currentState.x,
      y: e.clientY - currentState.y,
      width: currentWidth,
      height: currentHeight,
    };
  };

  const handleMouseMovePos = (e: React.MouseEvent) => {
    if (!isMoveMode) return;

    // Corner Resize Dragging
    if (resizingCorner) {
      e.stopPropagation();
      const deltaX = e.clientX - dragStartRef.current.x;
      const deltaY = e.clientY - dragStartRef.current.y;

      let newWidth = dragStartRef.current.width;
      let newHeight = dragStartRef.current.height;

      if (resizingCorner === 'se') {
        newWidth += deltaX;
        newHeight += deltaY;
      } else if (resizingCorner === 'sw') {
        newWidth -= deltaX;
        newHeight += deltaY;
      } else if (resizingCorner === 'ne') {
        newWidth += deltaX;
        newHeight -= deltaY;
      } else if (resizingCorner === 'nw') {
        newWidth -= deltaX;
        newHeight -= deltaY;
      }

      setBoxSize(id, label, newWidth, newHeight);
      return;
    }

    // Position Movement Dragging
    if (isDragging) {
      e.stopPropagation();
      const newX = Math.round(e.clientX - dragStartRef.current.x);
      const newY = Math.round(e.clientY - dragStartRef.current.y);
      setBoxPosition(id, label, newX, newY);
    }
  };

  const handleMouseUpPos = () => {
    if (isDragging) setIsDragging(false);
    if (resizingCorner) setResizingCorner(null);
  };

  // Corner Resize Handler Initiator
  const startCornerResize = (e: React.MouseEvent, corner: 'se' | 'sw' | 'ne' | 'nw') => {
    e.stopPropagation();
    e.preventDefault();
    setResizingCorner(corner);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      width: currentWidth,
      height: currentHeight,
    };
  };

  const transformStyle: React.CSSProperties = {
    ...(currentState.x !== 0 || currentState.y !== 0
      ? { transform: `translate(${currentState.x}px, ${currentState.y}px)` }
      : {}),
    ...(currentState.width ? { width: `${currentState.width}px` } : {}),
    ...(currentState.height ? { height: `${currentState.height}px` } : {}),
  };

  return (
    <div
      ref={boxRef}
      style={transformStyle}
      onMouseMove={handleMouseMovePos}
      onMouseUp={handleMouseUpPos}
      onMouseLeave={handleMouseUpPos}
      className={`relative transition-transform duration-75 inline-block ${isMoveMode ? 'cursor-grab active:cursor-grabbing' : ''
        } ${className}`}
    >
      {/* Tight Dashed Outline fitting EXACT Box Boundaries */}
      {isMoveMode && (
        <div className="absolute inset-0 rounded-[22px] border-2 border-dashed border-cyan-400 bg-cyan-950/15 backdrop-blur-[2px] z-40 pointer-events-none transition-all shadow-[0_0_20px_rgba(56,189,248,0.4)]" />
      )}

      {/* 4 Interactive Corner Drag Resize Handles */}
      {isMoveMode && (
        <>
          {/* Top-Left Corner Handle */}
          <div
            onMouseDown={(e) => startCornerResize(e, 'nw')}
            className="absolute -top-2 -left-2 w-4 h-4 rounded-full bg-cyan-400 border-2 border-white shadow-[0_0_10px_#38bdf8] z-50 cursor-nwse-resize hover:scale-125 transition-transform"
            title="Drag corner to resize box"
          />

          {/* Top-Right Corner Handle */}
          <div
            onMouseDown={(e) => startCornerResize(e, 'ne')}
            className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-cyan-400 border-2 border-white shadow-[0_0_10px_#38bdf8] z-50 cursor-nesw-resize hover:scale-125 transition-transform"
            title="Drag corner to resize box"
          />

          {/* Bottom-Left Corner Handle */}
          <div
            onMouseDown={(e) => startCornerResize(e, 'sw')}
            className="absolute -bottom-2 -left-2 w-4 h-4 rounded-full bg-cyan-400 border-2 border-white shadow-[0_0_10px_#38bdf8] z-50 cursor-nesw-resize hover:scale-125 transition-transform"
            title="Drag corner to resize box"
          />

          {/* Bottom-Right Corner Handle */}
          <div
            onMouseDown={(e) => startCornerResize(e, 'se')}
            className="absolute -bottom-2 -right-2 w-4 h-4 rounded-full bg-cyan-400 border-2 border-white shadow-[0_0_10px_#38bdf8] z-50 cursor-nwse-resize hover:scale-125 transition-transform"
            title="Drag corner to resize box"
          />
        </>
      )}

      {/* Floating Control Overlay Bar */}
      {isMoveMode && (
        <div
          onMouseDown={(e) => e.stopPropagation()}
          className="absolute -top-11 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1.5 px-3 py-1 bg-neutral-900/95 border border-cyan-500/60 rounded-full text-white shadow-xl shadow-cyan-950/60 text-[11px] font-mono pointer-events-auto whitespace-nowrap"
        >
          {/* Label + Drag Indicator */}
          <div
            onMouseDown={handleMouseDownPos}
            className="flex items-center gap-1 text-cyan-300 cursor-grab font-bold pr-1 border-r border-white/20 select-none"
            title="Drag to move box position"
          >
            <Move className="w-3.5 h-3.5" />
            <span>{label}</span>
          </div>

          {/* Live X/Y Position & W/H Dimension Readout */}
          <div className="flex items-center gap-1.5 text-cyan-200 font-semibold px-1">
            <span>X:{currentState.x >= 0 ? `+${currentState.x}` : currentState.x}</span>
            <span>Y:{currentState.y >= 0 ? `+${currentState.y}` : currentState.y}</span>
            {currentState.width && (
              <>
                <span className="text-white/40">|</span>
                <span className="text-purple-300">W:{currentWidth}</span>
                <span className="text-purple-300">H:{currentHeight}</span>
              </>
            )}
          </div>

          {/* Micro-Nudge Arrow Buttons */}
          <div className="flex items-center gap-0.5 border-l border-white/20 pl-1">
            <button
              onClick={() => updateBoxPosition(id, label, 0, -5)}
              className="p-1 rounded bg-white/10 hover:bg-cyan-500 hover:text-black transition-colors"
              title="Nudge Up (-5px)"
            >
              <ArrowUp className="w-3 h-3" />
            </button>
            <button
              onClick={() => updateBoxPosition(id, label, 0, 5)}
              className="p-1 rounded bg-white/10 hover:bg-cyan-500 hover:text-black transition-colors"
              title="Nudge Down (+5px)"
            >
              <ArrowDown className="w-3 h-3" />
            </button>
            <button
              onClick={() => updateBoxPosition(id, label, -5, 0)}
              className="p-1 rounded bg-white/10 hover:bg-cyan-500 hover:text-black transition-colors"
              title="Nudge Left (-5px)"
            >
              <ArrowLeft className="w-3 h-3" />
            </button>
            <button
              onClick={() => updateBoxPosition(id, label, 5, 0)}
              className="p-1 rounded bg-white/10 hover:bg-cyan-500 hover:text-black transition-colors"
              title="Nudge Right (+5px)"
            >
              <ArrowRight className="w-3 h-3" />
            </button>

            {/* Reset Box Button */}
            {(currentState.x !== 0 || currentState.y !== 0 || currentState.width || currentState.height) && (
              <button
                onClick={() => resetBoxState(id)}
                className="p-1 rounded bg-purple-500/30 hover:bg-purple-500 text-purple-200 hover:text-white transition-colors ml-0.5"
                title="Reset box position and size"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Child Card Content */}
      <div
        onMouseDown={isMoveMode ? handleMouseDownPos : undefined}
        className="w-full h-full"
      >
        {children}
      </div>
    </div>
  );
};
