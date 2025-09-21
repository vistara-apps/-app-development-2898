import React, { useState } from 'react';
import DashboardLayout from './components/DashboardLayout';
import Overview from './pages/Overview';
import CostAnalysis from './pages/CostAnalysis';
import Performance from './pages/Performance';
import Alerts from './pages/Alerts';
import Settings from './pages/Settings';

function App() {
  const [activeSection, setActiveSection] = useState('overview');

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return <Overview />;
      case 'costs':
        return <CostAnalysis />;
      case 'performance':
        return <Performance />;
      case 'alerts':
        return <Alerts />;
      case 'settings':
        return <Settings />;
      default:
        return <Overview />;
    }
  };

  return (
    <DashboardLayout 
      activeSection={activeSection} 
      onSectionChange={setActiveSection}
    >
      {renderContent()}
    </DashboardLayout>
  );
}

export default App;