import { EcosystemConfig } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Activity, Star, GitBranch, Zap } from 'lucide-react';

// Mock hub member data
const MOCK_HUB_MEMBERS = [
  { github: 'vitalikb', name: 'Vitalik B.', role: 'Protocol Researcher', activity: 94, badges: ['Ethereum', 'ZK'] },
  { github: 'gakonst', name: 'Georgios K.', role: 'Core Dev', activity: 87, badges: ['Rust', 'EVM'] },
  { github: 'pcaversaccio', name: 'Pascal C.', role: 'Security Auditor', activity: 78, badges: ['Solidity', 'DeFi'] },
  { github: 'frangio', name: 'Francisco G.', role: 'OSS Maintainer', activity: 72, badges: ['OpenZeppelin', 'ERC'] },
  { github: 'nmushegian', name: 'Nikolai M.', role: 'Protocol Builder', activity: 65, badges: ['L2', 'Bridges'] },
];

const MOCK_RECENT_EVENTS = [
  { title: 'ZK Proof Workshop', date: '2024-01-18', attendees: 34, type: 'workshop' },
  { title: 'Builder Demo Day', date: '2024-01-12', attendees: 89, type: 'showcase' },
  { title: 'ETH DevConnect Side Event', date: '2024-01-08', attendees: 210, type: 'conference' },
];

interface HubDashboardProps {
  ecosystem: EcosystemConfig;
}

export function HubDashboard({ ecosystem }: HubDashboardProps) {
  const themeColor = ecosystem.theme === 'blue' ? 'text-blue-400' : ecosystem.theme === 'emerald' ? 'text-emerald-400' : 'text-violet-400';

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Hub Header */}
      <div className="glass rounded-xl p-6 border-gradient">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-2xl`}>🏢</span>
              <Badge variant="outline" className={`${themeColor} border-current`}>{ecosystem.id.toUpperCase()}</Badge>
            </div>
            <h2 className={`text-2xl font-bold ${themeColor}`}>{ecosystem.name}</h2>
            <p className="text-muted-foreground mt-1 text-sm">{ecosystem.description}</p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold">{MOCK_HUB_MEMBERS.length}</p>
            <p className="text-xs text-muted-foreground">Active Builders</p>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-4 mt-6">
          {[
            { icon: Activity, label: 'Weekly Commits', value: '247' },
            { icon: GitBranch, label: 'Open PRs', value: '31' },
            { icon: Star, label: 'Reputation Score', value: '9.4k' },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="text-center p-3 rounded-lg bg-secondary/30">
              <Icon className={`w-4 h-4 mx-auto mb-1 ${themeColor}`} />
              <p className="text-lg font-semibold">{value}</p>
              <p className="text-xs text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Builders */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Users className="w-4 h-4 text-primary" />
              Top Builders
            </CardTitle>
            <CardDescription>Ranked by weekly activity score</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {MOCK_HUB_MEMBERS.map((member, i) => (
              <div key={member.github} className="flex items-center gap-3 group hover:bg-secondary/30 rounded-lg p-2 -mx-2 transition-colors">
                <span className="text-xs font-mono text-muted-foreground w-5 text-right">{i + 1}</span>
                <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{member.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{member.role}</p>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <div className="w-16 h-1.5 rounded-full bg-secondary overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-primary transition-all"
                      style={{ width: `${member.activity}%` }}
                    />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">{member.activity}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Events */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Zap className="w-4 h-4 text-primary" />
              Recent Events
            </CardTitle>
            <CardDescription>Community hub activity</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {MOCK_RECENT_EVENTS.map((event) => (
              <div key={event.title} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/20 border border-border/50">
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                  event.type === 'workshop' ? 'bg-violet-400' :
                  event.type === 'showcase' ? 'bg-emerald-400' : 'bg-amber-400'
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{event.title}</p>
                  <p className="text-xs text-muted-foreground">{new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                </div>
                <Badge variant="secondary" className="text-xs flex-shrink-0">
                  {event.attendees} builders
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Feature Flags */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Enabled Features</CardTitle>
          <CardDescription>Config-driven capabilities for this ecosystem</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            {Object.entries(ecosystem.features).map(([key, enabled]) => (
              <div key={key} className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm border ${
                enabled ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400' : 'border-border bg-secondary/30 text-muted-foreground'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${enabled ? 'bg-emerald-400' : 'bg-muted-foreground'}`} />
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </div>
            ))}
            {ecosystem.paymentCurrencies.map(curr => (
              <div key={curr} className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sm border border-violet-500/30 bg-violet-500/10 text-violet-400">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                {curr}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
