import { useState } from 'react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { Dashboard } from './components/Dashboard';
import { PlanBuilder } from './components/PlanBuilder';
import { PreviewPage } from './components/PreviewPage';
import { IdeaArchive } from './components/IdeaArchive';

type View = 'welcome' | 'dashboard' | 'builder' | 'preview' | 'ideas';

function App() {
  const [currentView, setCurrentView] = useState<View>('welcome');
  const [currentPlanId, setCurrentPlanId] = useState<string | null>(null);

  const handleStartPlanning = () => {
    setCurrentView('dashboard');
  };

  const handleEditPlan = (planId: string) => {
    setCurrentPlanId(planId);
    setCurrentView('builder');
  };

  const handlePreviewPlan = (planId: string) => {
    setCurrentPlanId(planId);
    setCurrentView('preview');
  };

  const handleBackToDashboard = () => {
    setCurrentPlanId(null);
    setCurrentView('dashboard');
  };

  const handleViewIdeas = () => {
    setCurrentView('ideas');
  };

  const handleConvertToPlan = (planId: string) => {
    setCurrentPlanId(planId);
    setCurrentView('builder');
  };

  const renderView = () => {
    switch (currentView) {
      case 'welcome':
        return <WelcomeScreen onStartPlanning={handleStartPlanning} />;

      case 'dashboard':
        return (
          <Dashboard
            onEditPlan={handleEditPlan}
            onPreviewPlan={handlePreviewPlan}
            onViewIdeas={handleViewIdeas}
          />
        );

      case 'builder':
        return currentPlanId ? (
          <PlanBuilder
            planId={currentPlanId}
            onBack={handleBackToDashboard}
            onPreview={() => handlePreviewPlan(currentPlanId)}
          />
        ) : null;

      case 'preview':
        return currentPlanId ? (
          <PreviewPage planId={currentPlanId} onBack={handleBackToDashboard} />
        ) : null;

      case 'ideas':
        return (
          <IdeaArchive
            onBack={handleBackToDashboard}
            onConvertToPlan={handleConvertToPlan}
          />
        );

      default:
        return <WelcomeScreen onStartPlanning={handleStartPlanning} />;
    }
  };

  return <div className="min-h-screen">{renderView()}</div>;
}

export default App;
