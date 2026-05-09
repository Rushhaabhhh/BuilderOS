import { useState } from 'react';
import { IonPage, IonContent, IonHeader, IonToolbar } from '@ionic/react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { loadReflections, saveReflection } from '@/services/storage.service';
import { BookOpen, Plus, TrendingUp, Award, Calendar } from 'lucide-react';

const SKILL_MILESTONES = [
  { label: 'First Commit', icon: '🚀', completed: true },
  { label: 'Merged PR', icon: '🔀', completed: true },
  { label: 'Open Source Contribution', icon: '🌍', completed: true },
  { label: 'Led a Project', icon: '👑', completed: false },
  { label: 'Shipped a Protocol', icon: '⚡', completed: false },
];

export function Profile() {
  const [username] = useState('builder'); // Would be set from auth context in production
  const [reflections, setReflections] = useState(() => loadReflections(username));
  const [newReflection, setNewReflection] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const handleSaveReflection = () => {
    if (!newReflection.trim()) return;
    saveReflection(username, newReflection.trim());
    setReflections(loadReflections(username));
    setNewReflection('');
    setIsAdding(false);
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar>
          <div className="flex items-center gap-2 px-4 py-2">
            <BookOpen className="w-5 h-5 text-primary" />
            <span className="font-bold text-sm">Builder Profile</span>
          </div>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <div className="max-w-3xl mx-auto px-4 py-6 pb-24 space-y-6">

          {/* Profile Header */}
          <div className="glass rounded-2xl p-6 animate-slide-up">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center text-2xl shadow-glow">
                🛠️
              </div>
              <div>
                <h1 className="text-xl font-bold gradient-text">@{username}</h1>
                <p className="text-sm text-muted-foreground">Web3 Builder · Ethereum Ecosystem</p>
                <div className="flex gap-2 mt-2">
                  <span className="tag">PLDG Cohort</span>
                  <span className="tag">Ethereum Hub</span>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mt-6">
              {[
                { icon: TrendingUp, label: 'Builder Score', value: '847' },
                { icon: Award, label: 'Contributions', value: '142' },
                { icon: Calendar, label: 'Active Days', value: '64' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="text-center p-3 rounded-xl bg-secondary/30">
                  <Icon className="w-4 h-4 mx-auto mb-1 text-primary" />
                  <p className="text-xl font-bold">{value}</p>
                  <p className="text-xs text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Skill Milestones */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Award className="w-4 h-4 text-primary" />
                Skill Milestones
              </CardTitle>
              <CardDescription>Track your builder journey</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {SKILL_MILESTONES.map(({ label, icon, completed }) => (
                <div
                  key={label}
                  className={`flex items-center gap-3 p-3 rounded-lg border transition-colors ${
                    completed
                      ? 'border-primary/30 bg-primary/5'
                      : 'border-border/50 bg-secondary/20 opacity-60'
                  }`}
                >
                  <span className="text-xl">{icon}</span>
                  <span className={`text-sm font-medium ${completed ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {label}
                  </span>
                  <div className="ml-auto">
                    {completed ? (
                      <Badge variant="secondary" className="bg-primary/10 text-primary border-none text-xs">Achieved</Badge>
                    ) : (
                      <Badge variant="outline" className="text-xs text-muted-foreground">Pending</Badge>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Self-Reflection Log */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-primary" />
                    Reflection Log
                  </CardTitle>
                  <CardDescription>Log your learning, wins, and blockers</CardDescription>
                </div>
                <Button size="sm" variant="outline" onClick={() => setIsAdding(true)} className="gap-1">
                  <Plus className="w-3.5 h-3.5" /> Add
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {isAdding && (
                <div className="space-y-2 p-3 rounded-xl border border-primary/30 bg-primary/5 animate-slide-up">
                  <Textarea
                    placeholder="What did you build, learn, or struggle with this week?"
                    value={newReflection}
                    onChange={e => setNewReflection(e.target.value)}
                    className="min-h-[80px] bg-transparent border-border/50 text-sm resize-none"
                    autoFocus
                  />
                  <div className="flex gap-2 justify-end">
                    <Button size="sm" variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
                    <Button size="sm" onClick={handleSaveReflection} disabled={!newReflection.trim()}>Save Reflection</Button>
                  </div>
                </div>
              )}

              {reflections.length === 0 && !isAdding ? (
                <p className="text-center text-sm text-muted-foreground py-8 italic">
                  No reflections yet. Start logging your builder journey.
                </p>
              ) : (
                reflections.map((r, i) => (
                  <div key={i} className="p-3 rounded-xl bg-secondary/20 border border-border/50 space-y-1 animate-fade-in">
                    <p className="text-xs text-muted-foreground font-mono">
                      {new Date(r.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                    </p>
                    <p className="text-sm leading-relaxed">{r.text}</p>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </IonContent>
    </IonPage>
  );
}
