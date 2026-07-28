import React, { createContext, useContext, useState, useEffect } from 'react';

export interface BoxState {
  x: number;
  y: number;
  width?: number;
  height?: number;
  label: string;
}

interface MoveBoxesContextType {
  isMoveMode: boolean;
  setIsMoveMode: (enabled: boolean) => void;
  boxStates: Record<string, BoxState>;
  updateBoxPosition: (id: string, label: string, deltaX: number, deltaY: number) => void;
  setBoxPosition: (id: string, label: string, x: number, y: number) => void;
  setBoxSize: (id: string, label: string, width: number, height: number) => void;
  resetBoxState: (id: string) => void;
  resetAllBoxStates: () => void;
  getOffsetPrompt: () => string;
  hasModifiedBoxes: boolean;
}

const MoveBoxesContext = createContext<MoveBoxesContextType | undefined>(undefined);

export const MoveBoxesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMoveMode, setIsMoveMode] = useState<boolean>(false);
  const [boxStates, setBoxStates] = useState<Record<string, BoxState>>(() => {
    try {
      const saved = sessionStorage.getItem('manas_box_states_v2');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      sessionStorage.setItem('manas_box_states_v2', JSON.stringify(boxStates));
    } catch {
      // Ignore storage errors
    }
  }, [boxStates]);

  const updateBoxPosition = (id: string, label: string, deltaX: number, deltaY: number) => {
    setBoxStates((prev) => {
      const current = prev[id] || { x: 0, y: 0, label };
      return {
        ...prev,
        [id]: {
          ...current,
          x: current.x + deltaX,
          y: current.y + deltaY,
          label,
        },
      };
    });
  };

  const setBoxPosition = (id: string, label: string, x: number, y: number) => {
    setBoxStates((prev) => {
      const current = prev[id] || { x: 0, y: 0, label };
      return {
        ...prev,
        [id]: { ...current, x, y, label },
      };
    });
  };

  const setBoxSize = (id: string, label: string, width: number, height: number) => {
    setBoxStates((prev) => {
      const current = prev[id] || { x: 0, y: 0, label };
      return {
        ...prev,
        [id]: {
          ...current,
          width: Math.max(160, Math.round(width)),
          height: Math.max(80, Math.round(height)),
          label,
        },
      };
    });
  };

  const resetBoxState = (id: string) => {
    setBoxStates((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const resetAllBoxStates = () => {
    setBoxStates({});
    sessionStorage.removeItem('manas_box_states_v2');
  };

  const hasModifiedBoxes = Object.values(boxStates).some(
    (b) => b.x !== 0 || b.y !== 0 || b.width !== undefined || b.height !== undefined
  );

  const getOffsetPrompt = () => {
    const modifiedItems = Object.entries(boxStates).filter(
      ([_, b]) => b.x !== 0 || b.y !== 0 || b.width !== undefined || b.height !== undefined
    );
    if (modifiedItems.length === 0) return 'No box positions or sizes were modified.';

    let prompt = 'Layout Position & Size Update Prompt for AI:\n';
    modifiedItems.forEach(([id, b]) => {
      const signX = b.x >= 0 ? `+${b.x}` : `${b.x}`;
      const signY = b.y >= 0 ? `+${b.y}` : `${b.y}`;
      const sizeStr = b.width && b.height ? `, Size: W: ${b.width}px x H: ${b.height}px` : '';
      prompt += `- ${b.label} (${id}): Offset X: ${signX}px, Y: ${signY}px${sizeStr}\n`;
    });
    return prompt;
  };

  return (
    <MoveBoxesContext.Provider
      value={{
        isMoveMode,
        setIsMoveMode,
        boxStates,
        updateBoxPosition,
        setBoxPosition,
        setBoxSize,
        resetBoxState,
        resetAllBoxStates,
        getOffsetPrompt,
        hasModifiedBoxes,
      }}
    >
      {children}
    </MoveBoxesContext.Provider>
  );
};

export const useMoveBoxes = () => {
  const context = useContext(MoveBoxesContext);
  if (!context) {
    throw new Error('useMoveBoxes must be used within a MoveBoxesProvider');
  }
  return context;
};
