import { useState } from 'react';
import { IonPage, IonContent, IonHeader, IonToolbar } from '@ionic/react';
import { ECOSYSTEMS } from '@/lib/ecosystem.config';
import { HubDashboard } from '@/components/HubDashboard/HubDashboard';
import { Button } from '@/components/ui/button';
import { Building2 } from 'lucide-react';

const ecosystemList = Object.values(ECOSYSTEMS);

export function HubView() {
  const [selectedId, setSelectedId] = useState(ecosystemList[0].id);
  const selected = ECOSYSTEMS[selectedId];

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar>
          <div className="flex items-center gap-2 px-4 py-2">
            <Building2 className="w-5 h-5 text-primary" />
            <span className="font-bold text-sm">Community Hubs</span>
          </div>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <div className="max-w-5xl mx-auto px-4 py-6 pb-24 space-y-6">
          {/* Ecosystem Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {ecosystemList.map(eco => (
              <Button
                key={eco.id}
                size="sm"
                variant={selectedId === eco.id ? 'default' : 'outline'}
                onClick={() => setSelectedId(eco.id)}
                className={`flex-shrink-0 transition-all ${
                  selectedId === eco.id
                    ? 'bg-gradient-primary text-white border-transparent shadow-glow-sm'
                    : 'border-border/50 hover:border-primary/40'
                }`}
              >
                {eco.name}
              </Button>
            ))}
          </div>

          {/* Hub Content */}
          <HubDashboard ecosystem={selected} />
        </div>
      </IonContent>
    </IonPage>
  );
}
