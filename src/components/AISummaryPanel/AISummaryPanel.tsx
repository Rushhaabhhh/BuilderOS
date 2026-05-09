import { useState, useEffect } from 'react';
import { AISummary } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Sparkles, RefreshCw, TrendingUp } from 'lucide-react';

interface AISummaryPanelProps {
  summary: AISummary | null;
  isLoading: boolean;
  onRegenerate?: () => void;
}

export function AISummaryPanel({ summary, isLoading, onRegenerate }: AISummaryPanelProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (!summary || isLoading) {
      setDisplayedText('');
      setIsComplete(false);
      return;
    }

    setIsComplete(false);
    let i = 0;
    const intervalId = setInterval(() => {
      i++;
      setDisplayedText(summary.text.slice(0, i));
      if (i >= summary.text.length) {
        clearInterval(intervalId);
        setIsComplete(true);
      }
    }, 12);

    return () => clearInterval(intervalId);
  }, [summary, isLoading]);

  return (
    <Card className="relative overflow-hidden border-primary/20 shadow-glow-sm">
      {/* Gradient accent bar */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-primary" />

      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-base">
            <div className="w-6 h-6 rounded-md bg-primary/20 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
            </div>
            Weekly Builder Summary
          </CardTitle>
          {summary && onRegenerate && (
            <Button variant="ghost" size="sm" onClick={onRegenerate} className="h-7 gap-1 text-xs text-muted-foreground hover:text-primary">
              <RefreshCw className="w-3 h-3" />
              Regenerate
            </Button>
          )}
        </div>
        <CardDescription>AI-powered intelligence from your recent activity</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full rounded-md" />
            <Skeleton className="h-4 w-[88%] rounded-md" />
            <Skeleton className="h-4 w-[72%] rounded-md" />
          </div>
        ) : !summary ? (
          <div className="flex items-center gap-3 py-4 text-muted-foreground">
            <div className="w-8 h-8 rounded-full bg-secondary/60 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <p className="text-sm italic">Enter a GitHub handle to generate your weekly intelligence summary.</p>
          </div>
        ) : (
          <>
            {/* Typewriter Summary */}
            <div className="text-sm leading-relaxed min-h-[3.5rem] font-medium">
              {displayedText}
              {!isComplete && (
                <span className="inline-block w-0.5 h-4 bg-primary animate-pulse ml-0.5 align-middle" />
              )}
            </div>

            {isComplete && (
              <>
                {/* Highlights */}
                <div className="pt-3 border-t border-border/50 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    <TrendingUp className="w-3 h-3" /> Key Highlights
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {summary.highlights.map((hl, i) => (
                      <span key={i} className="tag animate-fade-in">{hl}</span>
                    ))}
                  </div>
                </div>

                {/* Opportunities */}
                <div className="pt-3 border-t border-border/50 space-y-2">
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    🎯 Suggested Opportunities
                  </div>
                  <div className="space-y-1.5">
                    {summary.suggestedOpportunities.map((opp, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 text-sm text-muted-foreground animate-fade-in p-2 rounded-lg hover:bg-secondary/30 transition-colors cursor-pointer"
                        style={{ animationDelay: `${i * 100}ms` }}
                      >
                        <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                        {opp}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
