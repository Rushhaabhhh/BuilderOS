import React from 'react';
import { Redirect, Route } from 'react-router-dom';
import {
  IonApp, IonRouterOutlet, IonTabBar, IonTabButton, IonTabs,
  IonIcon, IonLabel, setupIonicReact
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { flashOutline, personOutline, businessOutline } from 'ionicons/icons';
import { Dashboard } from './pages/Dashboard';
import { Profile } from './pages/Profile';
import { HubView } from './pages/HubView';

/* Core Ionic CSS */
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* BuilderOS Design System */
import './index.css';

setupIonicReact({ mode: 'md' });

const App: React.FC = () => (
  <IonApp className="dark">
    <IonReactRouter>
      <IonTabs>
        <IonRouterOutlet>
          <Route exact path="/dashboard">
            <Dashboard />
          </Route>
          <Route exact path="/profile">
            <Profile />
          </Route>
          <Route exact path="/hubs">
            <HubView />
          </Route>
          <Route exact path="/">
            <Redirect to="/dashboard" />
          </Route>
        </IonRouterOutlet>

        <IonTabBar slot="bottom">
          <IonTabButton tab="dashboard" href="/dashboard">
            <IonIcon icon={flashOutline} />
            <IonLabel>Dashboard</IonLabel>
          </IonTabButton>
          <IonTabButton tab="profile" href="/profile">
            <IonIcon icon={personOutline} />
            <IonLabel>Profile</IonLabel>
          </IonTabButton>
          <IonTabButton tab="hubs" href="/hubs">
            <IonIcon icon={businessOutline} />
            <IonLabel>Hubs</IonLabel>
          </IonTabButton>
        </IonTabBar>
      </IonTabs>
    </IonReactRouter>
  </IonApp>
);

export default App;
