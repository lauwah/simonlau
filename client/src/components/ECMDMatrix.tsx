import { ECMD_CELLS, ECMD_STAGES, ECMD_LEVELS, getStatusFromCount, type ECMDStage, type ECMDLevel } from "@shared/ecmdData";
import { Card } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface ECMDMatrixProps {
  progress?: Record<string, number>; // e.g., { "engage-basic": 3, "create-proficient": 1 }
  onCellClick?: (stage: ECMDStage, level: ECMDLevel) => void;
  interactive?: boolean;
  showLabels?: boolean;
}

export default function ECMDMatrix({ 
  progress = {}, 
  onCellClick, 
  interactive = true,
  showLabels = true 
}: ECMDMatrixProps) {
  const stages: ECMDStage[] = ['engage', 'create', 'manage', 'design'];
  const levels: ECMDLevel[] = ['basic', 'proficient', 'advanced'];

  const getCellData = (stage: ECMDStage, level: ECMDLevel) => {
    const cell = ECMD_CELLS.find(c => c.stage === stage && c.level === level);
    const key = `${stage}-${level}`;
    const count = progress[key] || 0;
    const status = getStatusFromCount(count);
    return { cell, count, status };
  };

  const getStageColor = (stage: ECMDStage) => {
    return ECMD_STAGES[stage].color;
  };

  const getStatusBorderColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'border-green-500';
      case 'in-progress':
        return 'border-yellow-500';
      default:
        return 'border-white/10';
    }
  };

  const getStatusBgColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20';
      case 'in-progress':
        return 'bg-yellow-500/20';
      default:
        return 'bg-transparent';
    }
  };

  return (
    <div className="w-full">
      {/* Matrix Grid */}
      <div className="relative">
        {/* Column Headers (Levels) */}
        {showLabels && (
          <div className="grid grid-cols-[120px_1fr_1fr_1fr] gap-2 mb-2">
            <div></div>
            {levels.map(level => (
              <div key={level} className="text-center">
                <div className="text-sm font-bold text-white">
                  {ECMD_LEVELS[level].nameEn}
                </div>
                <div className="text-xs text-muted-foreground">
                  {ECMD_LEVELS[level].nameZh}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Matrix Rows */}
        <div className="space-y-2">
          {stages.map(stage => (
            <div key={stage} className="grid grid-cols-[120px_1fr_1fr_1fr] gap-2">
              {/* Row Header (Stage) */}
              {showLabels && (
                <div 
                  className="flex flex-col items-center justify-center p-4 rounded-lg"
                  style={{ backgroundColor: `${getStageColor(stage)}20` }}
                >
                  <div className="text-3xl mb-1">{ECMD_STAGES[stage].icon}</div>
                  <div className="text-sm font-bold text-white text-center">
                    {ECMD_STAGES[stage].nameEn}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {ECMD_STAGES[stage].nameZh}
                  </div>
                </div>
              )}

              {/* Cells */}
              {levels.map(level => {
                const { cell, count, status } = getCellData(stage, level);
                if (!cell) return null;

                return (
                  <TooltipProvider key={`${stage}-${level}`}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Card
                          className={cn(
                            "p-4 transition-all cursor-pointer border-2",
                            getStatusBorderColor(status),
                            getStatusBgColor(status),
                            interactive && "hover:scale-105 hover:shadow-lg"
                          )}
                          style={{ 
                            backgroundColor: `${getStageColor(stage)}10`,
                            borderColor: status !== 'not-started' ? undefined : `${getStageColor(stage)}30`
                          }}
                          onClick={() => interactive && onCellClick?.(stage, level)}
                        >
                          {/* Cell Icon */}
                          <div className="text-2xl mb-2 text-center">{cell.icon}</div>
                          
                          {/* Cell Title */}
                          <div className="text-center mb-2">
                            <div className="text-sm font-bold text-white line-clamp-2 min-h-[2.5rem]">
                              {cell.titleEn}
                            </div>
                            <div className="text-xs text-muted-foreground mt-1">
                              {cell.titleZh}
                            </div>
                          </div>

                          {/* Record Count */}
                          {count > 0 && (
                            <div className="text-center">
                              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/10 text-white font-bold text-sm">
                                {count}
                              </span>
                            </div>
                          )}
                        </Card>
                      </TooltipTrigger>
                      <TooltipContent side="top" className="max-w-sm">
                        <div className="space-y-2">
                          <div>
                            <p className="font-bold text-sm">{cell.titleEn} ({cell.titleZh})</p>
                            <p className="text-xs text-muted-foreground mt-1">{cell.descriptionEn}</p>
                          </div>
                          {cell.examples.length > 0 && (
                            <div>
                              <p className="text-xs font-semibold mb-1">Examples:</p>
                              <ul className="text-xs text-muted-foreground space-y-1">
                                {cell.examples.slice(0, 2).map((example, i) => (
                                  <li key={i}>• {example}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {count > 0 && (
                            <div className="text-xs text-primary font-semibold">
                              {count} record{count > 1 ? 's' : ''} · {status === 'completed' ? 'Completed ✅' : 'In Progress ⏳'}
                            </div>
                          )}
                        </div>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                );
              })}
            </div>
          ))}
        </div>

        {/* Legend */}
        {showLabels && (
          <div className="flex gap-6 mt-6 text-sm text-muted-foreground justify-center border-t border-white/10 pt-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded border-2 border-green-500 bg-green-500/20" />
              Completed (2+ records)
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded border-2 border-yellow-500 bg-yellow-500/20" />
              In Progress (1 record)
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded border-2 border-white/10" />
              Not Started
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
