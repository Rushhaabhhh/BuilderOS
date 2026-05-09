import { useState, useRef, useEffect } from 'react';
import {
  IonModal, IonHeader, IonToolbar, IonTitle, IonContent, IonButton,
  IonButtons
} from '@ionic/react';
import { GithubProfile, GithubCommit, GithubPR, AISummary } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { Bot, Send, X, Sparkles } from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'ai';
  text: string;
  timestamp: Date;
}

interface CopilotChatProps {
  isOpen: boolean;
  onClose: () => void;
  profile: GithubProfile | null;
  commits: GithubCommit[];
  prs: GithubPR[];
  aiSummary: AISummary | null;
}

// Mock intelligent responses based on context
function generateCopilotReply(
  query: string,
  profile: GithubProfile | null,
  commits: GithubCommit[],
  prs: GithubPR[],
  aiSummary: AISummary | null
): string {
  const q = query.toLowerCase();
  const name = profile?.name || profile?.login || 'this builder';

  if (q.includes('repos') || q.includes('repository') || q.includes('projects')) {
    const repos = [...new Set(commits.map(c => c.repository.name))];
    return repos.length > 0
      ? `${name} has been active in ${repos.length} repositor${repos.length > 1 ? 'ies' : 'y'}: **${repos.join(', ')}**. Their most recent work shows consistent iteration across multiple projects.`
      : `I don't see recent commit data for ${name}. They may work in private repositories or have been less active recently.`;
  }

  if (q.includes('pr') || q.includes('pull request')) {
    return prs.length > 0
      ? `${name} has ${prs.length} recent pull request${prs.length > 1 ? 's' : ''}. Their latest PR: "${prs[0]?.title}". This shows strong collaborative development habits.`
      : `No recent PRs found for ${name}. They may prefer direct commits or work in private repos.`;
  }

  if (q.includes('skill') || q.includes('language') || q.includes('tech')) {
    const langs = [...new Set(commits.map(c => c.repository.language).filter(Boolean))];
    return langs.length > 0
      ? `Based on their recent commits, ${name} works primarily with **${langs.join(', ')}**. This positions them well for roles requiring full-stack or Web3 development.`
      : `I can see commit activity for ${name} but couldn't determine their primary languages from the available data.`;
  }

  if (q.includes('invoice') || q.includes('pay') || q.includes('money')) {
    return `The BuilderOS invoice for ${name} is pre-populated with their ${commits.length + prs.length} recent contributions. You can set a rate in the Invoice Panel and export a signed JSON for IPFS storage. For automatic payments, the invoice supports **x402** (agent-triggered), **MPP** (streaming), and **ERC-8004** (programmable) payment protocols.`;
  }

  if (q.includes('opportunit') || q.includes('grant') || q.includes('bounty')) {
    const opps = aiSummary?.suggestedOpportunities || [];
    return opps.length > 0
      ? `Based on ${name}'s activity profile, here are top opportunities:\n${opps.map((o, i) => `${i + 1}. ${o}`).join('\n')}`:
      `Load a builder profile first, and I'll analyze their activity to suggest personalized opportunities.`;
  }

  if (q.includes('summar') || q.includes('overview') || q.includes('about')) {
    return aiSummary?.text || `I need to analyze ${name}'s data first. Once loaded, I can give you a full weekly builder intelligence summary.`;
  }

  if (q.includes('follow') || q.includes('follower')) {
    return profile
      ? `${name} has **${profile.followers} followers** and is following **${profile.following}** accounts on GitHub. Their public presence spans ${profile.public_repos} repositories.`
      : `Load a builder profile first to see their network stats.`;
  }

  if (q.includes('help') || q.includes('what can you')) {
    return `I'm the BuilderOS Co-Pilot! I can help you:\n• 📊 **Summarize** a builder's recent activity\n• 🔧 **Analyze** their skills and languages\n• 💸 **Explain** invoice and payment options\n• 🎯 **Suggest** grants, bounties, and opportunities\n• 🤝 **Find** collaboration prospects\n\nJust ask me anything about the builder you've loaded!`;
  }

  // Generic fallback
  return profile
    ? `Great question about ${name}! Based on their ${commits.length} recent commits and ${prs.length} pull requests, they appear to be an active contributor. Is there something specific about their contributions, skills, or opportunities you'd like me to explore?`
    : `I'm ready to assist! Load a GitHub profile first using the search bar, and then I can answer specific questions about their contributions, skills, and payment setup.`;
}

export function CopilotChat({ isOpen, onClose, profile, commits, prs, aiSummary }: CopilotChatProps) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'ai',
      text: `👋 Hi! I'm your **BuilderOS Co-Pilot**. Load a GitHub profile and ask me anything — skills, contributions, opportunities, or how to get paid with Web3 invoicing.`,
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text) return;

    const userMsg: ChatMessage = { role: 'user', text, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI "thinking" delay
    await new Promise(r => setTimeout(r, 800 + Math.random() * 700));

    const reply = generateCopilotReply(text, profile, commits, prs, aiSummary);
    setMessages(prev => [...prev, { role: 'ai', text: reply, timestamp: new Date() }]);
    setIsTyping(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatMessage = (text: string) => {
    // Minimal markdown-like formatting
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br/>');
  };

  const quickPrompts = ['What are their top skills?', 'Show me opportunities', 'Explain the invoice'];

  return (
    <IonModal isOpen={isOpen} onDidDismiss={onClose} breakpoints={[0, 0.6, 1]} initialBreakpoint={0.6}>
      <IonHeader className="ion-no-border">
        <IonToolbar>
          <div className="flex items-center gap-2 px-4 py-2">
            <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <IonTitle className="p-0 text-sm font-semibold">BuilderOS Co-Pilot</IonTitle>
              <p className="text-xs text-muted-foreground status-online">Active</p>
            </div>
          </div>
          <IonButtons slot="end">
            <IonButton onClick={onClose} fill="clear">
              <X className="w-5 h-5" />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <div className="flex flex-col h-full">
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-2 animate-slide-up ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                {msg.role === 'ai' && (
                  <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot className="w-3.5 h-3.5 text-primary" />
                  </div>
                )}
                <div
                  className={msg.role === 'user' ? 'msg-user' : 'msg-ai'}
                  dangerouslySetInnerHTML={{ __html: formatMessage(msg.text) }}
                />
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2 animate-fade-in">
                <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-3.5 h-3.5 text-primary" />
                </div>
                <div className="msg-ai">
                  <span className="flex gap-1 items-center h-4">
                    <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick prompts */}
          {messages.length <= 1 && (
            <div className="px-4 pb-2 flex gap-2 flex-wrap">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => { setInput(prompt); }}
                  className="tag text-xs cursor-pointer hover:bg-primary/20 transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="px-4 py-3 border-t border-border flex gap-2 items-center">
            <Input
              placeholder="Ask anything about this builder…"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-secondary/50"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center flex-shrink-0 disabled:opacity-40 hover:bg-primary/80 transition-colors"
            >
              <Send className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </IonContent>
    </IonModal>
  );
}
