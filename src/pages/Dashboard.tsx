import { useState } from 'react';
import { IonPage, IonContent, IonHeader, IonToolbar } from '@ionic/react';
import { GithubProfile, GithubCommit, GithubPR, AISummary, Invoice } from '@/lib/types';
import { fetchGithubProfile, fetchRecentCommits, fetchRecentPRs } from '@/services/github.service';
import { generateBuilderSummary } from '@/services/ai.service';
import { generateInvoice } from '@/services/invoice.service';
import { saveInvoiceLocally } from '@/services/storage.service';
import { GithubPanel } from '@/components/GithubPanel/GithubPanel';
import { AISummaryPanel } from '@/components/AISummaryPanel/AISummaryPanel';
import { InvoicePanel } from '@/components/InvoicePanel/InvoicePanel';
import { SkillGraph } from '@/components/SkillGraph/SkillGraph';
import { CopilotChat } from '@/components/CopilotChat/CopilotChat';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Loader2, Sparkles, Zap } from 'lucide-react';

export function Dashboard() {
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);

  const [profile, setProfile] = useState<GithubProfile | null>(null);
  const [commits, setCommits] = useState<GithubCommit[]>([]);
  const [prs, setPrs] = useState<GithubPR[]>([]);
  const [aiSummary, setAiSummary] = useState<AISummary | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [invoice, setInvoice] = useState<Invoice | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;

    setLoading(true);
    setError(null);
    setProfile(null);
    setCommits([]);
    setPrs([]);
    setAiSummary(null);
    setInvoice(null);

    try {
      const [fetchedProfile, fetchedCommits, fetchedPrs] = await Promise.all([
        fetchGithubProfile(username.trim()),
        fetchRecentCommits(username.trim()),
        fetchRecentPRs(username.trim()),
      ]);

      setProfile(fetchedProfile);
      setCommits(fetchedCommits);
      setPrs(fetchedPrs);

      setAiLoading(true);
      const summary = await generateBuilderSummary(fetchedProfile, fetchedCommits, fetchedPrs);
      setAiSummary(summary);
      setAiLoading(false);

      const newInvoice = generateInvoice(fetchedProfile, fetchedCommits, fetchedPrs, summary, 1500, 'USDC', '');
      setInvoice(newInvoice);
      await saveInvoiceLocally(newInvoice);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'An error occurred while fetching data.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar>
          <div className="flex items-center justify-between px-4 py-2">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-sm gradient-text">BuilderOS</span>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setIsCopilotOpen(true)}
              className="gap-1.5 border-primary/30 text-primary hover:bg-primary/10"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Co-Pilot
            </Button>
          </div>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <div className="max-w-7xl mx-auto px-4 py-6 space-y-6 pb-24">

          {/* Hero Section */}
          <div className="text-center py-6 animate-fade-in">
            <h1 className="text-4xl font-extrabold tracking-tight gradient-text mb-2">
              Builder Intelligence
            </h1>
            <p className="text-muted-foreground max-w-lg mx-auto text-sm leading-relaxed">
              Aggregate GitHub contributions · Generate AI insights · Produce Web3 invoices
            </p>

            {/* Search */}
            <form onSubmit={handleSearch} className="flex gap-2 mt-6 max-w-md mx-auto">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Enter GitHub handle…"
                  className="pl-9 bg-secondary/50 border-border/50 focus:border-primary/50 h-10"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="bg-gradient-primary hover:opacity-90 text-white font-semibold px-5 h-10 transition-opacity"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Analyze'}
              </Button>
            </form>
          </div>

          {/* Error State */}
          {error && (
            <div className="p-4 bg-destructive/10 text-destructive border border-destructive/20 rounded-xl animate-fade-in">
              ⚠️ {error}
            </div>
          )}

          {/* Loading State */}
          {loading && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-pulse">
              <div className="space-y-4">
                {[180, 120, 300].map(h => (
                  <div key={h} className="rounded-xl bg-secondary/40" style={{ height: h }} />
                ))}
              </div>
              <div className="lg:col-span-2 space-y-4">
                {[160, 400].map(h => (
                  <div key={h} className="rounded-xl bg-secondary/40" style={{ height: h }} />
                ))}
              </div>
            </div>
          )}

          {/* Main Dashboard Grid */}
          {profile && !loading && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-slide-up">
              {/* Left: GitHub + Skill Graph */}
              <div className="lg:col-span-1 space-y-6">
                <GithubPanel profile={profile} commits={commits} prs={prs} />
                <SkillGraph commits={commits} />
              </div>

              {/* Right: AI Summary + Invoice */}
              <div className="lg:col-span-2 flex flex-col gap-6">
                <AISummaryPanel summary={aiSummary} isLoading={aiLoading} />
                <div className="flex-1 min-h-[420px]">
                  <InvoicePanel invoice={invoice} onInvoiceUpdate={setInvoice} />
                </div>
              </div>
            </div>
          )}

          {/* Empty State */}
          {!profile && !loading && !error && (
            <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
              <div className="relative mb-6">
                <div className="w-20 h-20 rounded-2xl glass flex items-center justify-center glow-sm">
                  <Search className="w-9 h-9 text-primary" />
                </div>
              </div>
              <h2 className="text-2xl font-bold mb-2">No Builder Loaded</h2>
              <p className="text-muted-foreground max-w-sm text-sm leading-relaxed">
                Enter any GitHub username to aggregate their contributions, generate an AI-powered summary, and produce a verifiable Web3 invoice.
              </p>
              <div className="flex gap-2 mt-6">
                {['torvalds', 'gaearon', 'nicolo-ribaudo'].map(u => (
                  <button
                    key={u}
                    onClick={() => setUsername(u)}
                    className="tag text-xs cursor-pointer hover:bg-primary/20 transition-colors"
                  >
                    @{u}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </IonContent>

      {/* Copilot Chat Modal */}
      <CopilotChat
        isOpen={isCopilotOpen}
        onClose={() => setIsCopilotOpen(false)}
        profile={profile}
        commits={commits}
        prs={prs}
        aiSummary={aiSummary}
      />
    </IonPage>
  );
}
