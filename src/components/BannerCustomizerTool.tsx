import React, { useState } from 'react';
import { Edit3, Copy, Check, Layers, ChevronUp, ChevronDown, SlidersHorizontal, Move, RotateCcw, ClipboardCheck } from 'lucide-react';
import { useMoveBoxes } from '../context/MoveBoxesContext';

interface BannerCustomizerToolProps {
  activeTemplate: 'manas-advertising' | 'eco-real-estate' | 'treopps';
  setActiveTemplate: (template: 'manas-advertising' | 'eco-real-estate' | 'treopps') => void;
  isEditable: boolean;
  setIsEditable: (editable: boolean) => void;
  onResetActiveTemplate: () => void;
  bgImageUrl?: string;
  onBgImageChange?: (url: string) => void;
}

export const BannerCustomizerTool: React.FC<BannerCustomizerToolProps> = ({
  activeTemplate,
  setActiveTemplate,
  isEditable,
  setIsEditable,
  onResetActiveTemplate,
  bgImageUrl,
  onBgImageChange,
}) => {
  const [copied, setCopied] = useState(false);
  const [copiedLayout, setCopiedLayout] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const { isMoveMode, setIsMoveMode, resetAllBoxStates, getOffsetPrompt, hasModifiedBoxes } = useMoveBoxes();

  const handleCopyCode = () => {
    const templateTitle =
      activeTemplate === 'manas-advertising'
        ? 'Manas Advertising'
        : activeTemplate === 'eco-real-estate'
        ? 'Eco Real Estate'
        : 'Treopps';

    const codeSnippet = `
<!-- ${templateTitle} (DM Sans + Pure White on Plain Black) -->
<div class="bg-black text-white font-['DM_Sans'] min-h-screen p-6">
  <!-- Reconstructed pure white on plain black layout -->
</div>
`.trim();

    navigator.clipboard.writeText(codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyLayoutForAI = () => {
    const promptText = getOffsetPrompt();
    navigator.clipboard.writeText(promptText);
    setCopiedLayout(true);
    setTimeout(() => setCopiedLayout(false), 2500);
  };

  const getTemplateLabel = () => {
    switch (activeTemplate) {
      case 'manas-advertising':
        return 'Manas Advertising (Default)';
      case 'eco-real-estate':
        return 'Eco Real Estate';
      case 'treopps':
        return 'Treopps';
      default:
        return 'Manas Advertising';
    }
  };

  return (
    <div className="w-full bg-neutral-950/95 border-b border-white/20 sticky top-0 z-50 backdrop-blur-xl px-4 py-2.5 transition-all shadow-xl">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs text-white">
        
        {/* Top Header Row of Tool */}
        <div className="flex items-center justify-between w-full sm:w-auto gap-4">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-purple-400" />
            <span className="font-bold text-white text-xs sm:text-sm">
              Customizer Bar
            </span>
            <span className="text-[10px] bg-purple-950/80 border border-purple-500/40 text-purple-300 font-semibold px-2 py-0.5 rounded-full">
              {getTemplateLabel()}
            </span>
          </div>

          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            aria-expanded={!isCollapsed}
            aria-label={isCollapsed ? 'Expand Customizer Toolbar' : 'Collapse Customizer Toolbar'}
            className="p-1 rounded-lg border border-white/20 text-white/80 hover:text-white bg-white/5 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-400"
          >
            {isCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
          </button>
        </div>

        {/* Collapsible Panel */}
        {!isCollapsed && (
          <div className="w-full sm:w-auto flex flex-wrap items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-white/10">
            
            {/* Template Selector */}
            <div className="flex items-center bg-white/10 p-1 rounded-lg border border-white/20 flex-wrap">
              <span className="text-[10px] uppercase font-semibold text-white/50 px-2 flex items-center gap-1">
                <Layers className="w-3 h-3 text-white" /> Template:
              </span>
              <button
                onClick={() => setActiveTemplate('manas-advertising')}
                aria-label="Switch to Manas Advertising Template"
                className={`px-2.5 py-1 rounded-md transition-all font-semibold text-xs ${
                  activeTemplate === 'manas-advertising'
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                Manas Advertising
              </button>
              <button
                onClick={() => setActiveTemplate('eco-real-estate')}
                aria-label="Switch to Eco Real Estate Template"
                className={`px-2.5 py-1 rounded-md transition-all font-semibold text-xs ${
                  activeTemplate === 'eco-real-estate'
                    ? 'bg-white text-black shadow-md'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                Eco Real Estate
              </button>
              <button
                onClick={() => setActiveTemplate('treopps')}
                aria-label="Switch to Treopps Template"
                className={`px-2.5 py-1 rounded-md transition-all font-semibold text-xs ${
                  activeTemplate === 'treopps'
                    ? 'bg-white text-black shadow-md'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                Treopps
              </button>
            </div>

            {/* Background Selector for Manas Advertising */}
            {activeTemplate === 'manas-advertising' && onBgImageChange && (
              <div className="hidden lg:flex items-center gap-1.5 bg-white/5 p-1 rounded-lg border border-white/20">
                <span className="text-[10px] uppercase font-semibold text-white/50 px-1.5">Bg:</span>
                <button
                  onClick={() => onBgImageChange('https://images.unsplash.com/photo-1542744094-3a31b272c490?q=80&w=2000&auto=format&fit=crop')}
                  className="px-2 py-0.5 rounded text-[11px] bg-white/10 hover:bg-white/20 font-medium text-white"
                >
                  Office
                </button>
                <button
                  onClick={() => onBgImageChange('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop')}
                  className="px-2 py-0.5 rounded text-[11px] bg-white/10 hover:bg-white/20 font-medium text-white"
                >
                  Studio
                </button>
                <button
                  onClick={() => onBgImageChange('https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=2000&auto=format&fit=crop')}
                  className="px-2 py-0.5 rounded text-[11px] bg-white/10 hover:bg-white/20 font-medium text-white"
                >
                  Executive
                </button>
              </div>
            )}

            {/* Move Boxes Mode & Editing Controls */}
            <div className="flex items-center gap-2 flex-wrap">
              
              {/* Move Boxes Mode Toggle Button */}
              <button
                onClick={() => setIsMoveMode(!isMoveMode)}
                aria-label={isMoveMode ? 'Disable Move Boxes Mode' : 'Enable Move Boxes Mode'}
                className={`px-3 py-1.5 rounded-lg border transition-all flex items-center gap-1.5 font-semibold ${
                  isMoveMode
                    ? 'bg-cyan-500 text-black border-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.6)] animate-pulse'
                    : 'bg-cyan-950/40 text-cyan-300 border-cyan-500/40 hover:bg-cyan-900/50 hover:border-cyan-400'
                }`}
              >
                <Move className="w-3.5 h-3.5" />
                <span>{isMoveMode ? 'Move Boxes ON' : 'Move Boxes Mode'}</span>
              </button>

              {/* Copy Layout for AI Button */}
              {(isMoveMode || hasModifiedBoxes) && (
                <button
                  onClick={handleCopyLayoutForAI}
                  aria-label="Copy New Layout Coordinates for AI"
                  className="px-3 py-1.5 rounded-lg border border-purple-400/80 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-medium shadow-md shadow-purple-950/60 transition-all flex items-center gap-1.5"
                >
                  {copiedLayout ? <ClipboardCheck className="w-3.5 h-3.5 text-green-300" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedLayout ? 'Copied Coordinates!' : 'Copy New Layout for AI'}</span>
                </button>
              )}

              {/* Reset Box Positions Button */}
              {hasModifiedBoxes && (
                <button
                  onClick={resetAllBoxStates}
                  title="Reset all box drag positions back to default (0,0)"
                  aria-label="Reset all box drag positions"
                  className="px-2.5 py-1.5 rounded-lg border border-red-500/40 bg-red-950/40 text-red-300 hover:bg-red-900/50 hover:text-white transition-colors flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span className="text-xs">Reset All Positions</span>
                </button>
              )}

              {/* Edit text toggle */}
              <button
                onClick={() => setIsEditable(!isEditable)}
                aria-label={isEditable ? 'Disable live text editing' : 'Enable live text editing'}
                className={`px-3 py-1.5 rounded-lg border transition-all flex items-center gap-1.5 font-medium ${
                  isEditable
                    ? 'bg-purple-600 text-white border-purple-400'
                    : 'bg-black text-white border-white/30 hover:border-white'
                }`}
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{isEditable ? 'Editing On' : 'Live Edit Text'}</span>
              </button>

              {/* Copy Code */}
              <button
                onClick={handleCopyCode}
                aria-label="Copy HTML snippet"
                className="px-3 py-1.5 rounded-lg border border-white/30 bg-white/10 hover:bg-white hover:text-black transition-all flex items-center gap-1.5 font-medium"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy HTML'}</span>
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
