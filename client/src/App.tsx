import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState } from "react";
import LoginForm from "@/components/LoginForm";
import AdminDashboard from "@/components/AdminDashboard";
import FarmerDashboard from "@/components/FarmerDashboard";
import AddFarmerForm from "@/components/AddFarmerForm";
import AddServiceForm from "@/components/AddServiceForm";

type UserType = 'admin' | 'farmer' | null;
type ViewType = 'login' | 'dashboard' | 'add-farmer' | 'add-service';

function App() {
  const [userType, setUserType] = useState<UserType>(null);
  const [currentView, setCurrentView] = useState<ViewType>('login');

  const handleAdminLogin = () => {
    console.log('Admin login successful');
    setUserType('admin');
    setCurrentView('dashboard');
  };

  const handleFarmerLogin = () => {
    console.log('Farmer login successful');
    setUserType('farmer');
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setUserType(null);
    setCurrentView('login');
  };

  const handleNavigation = (view: ViewType) => {
    setCurrentView(view);
  };

  const renderCurrentView = () => {
    if (currentView === 'login') {
      return (
        <LoginForm 
          onAdminLogin={handleAdminLogin}
          onFarmerLogin={handleFarmerLogin}
        />
      );
    }

    if (userType === 'admin') {
      switch (currentView) {
        case 'dashboard':
          return <AdminDashboard />;
        case 'add-farmer':
          return (
            <AddFarmerForm 
              onBack={() => handleNavigation('dashboard')}
              onSave={(farmer) => {
                console.log('Farmer added:', farmer);
                handleNavigation('dashboard');
              }}
            />
          );
        case 'add-service':
          return (
            <AddServiceForm 
              onBack={() => handleNavigation('dashboard')}
              onSave={(service) => {
                console.log('Service added:', service);
                handleNavigation('dashboard');
              }}
            />
          );
        default:
          return <AdminDashboard />;
      }
    }

    if (userType === 'farmer') {
      return <FarmerDashboard />;
    }

    return (
      <LoginForm 
        onAdminLogin={handleAdminLogin}
        onFarmerLogin={handleFarmerLogin}
      />
    );
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          {/* Quick navigation for demo purposes */}
          {userType && (
            <div className="fixed top-4 right-4 z-50 flex gap-2">
              <button 
                onClick={() => handleNavigation('dashboard')}
                className="px-3 py-1 bg-primary text-primary-foreground rounded text-sm"
                data-testid="nav-dashboard"
              >
                डैशबोर्ड
              </button>
              {userType === 'admin' && (
                <>
                  <button 
                    onClick={() => handleNavigation('add-farmer')}
                    className="px-3 py-1 bg-secondary text-secondary-foreground rounded text-sm"
                    data-testid="nav-add-farmer"
                  >
                    किसान जोड़ें
                  </button>
                  <button 
                    onClick={() => handleNavigation('add-service')}
                    className="px-3 py-1 bg-secondary text-secondary-foreground rounded text-sm"
                    data-testid="nav-add-service"
                  >
                    सेवा जोड़ें
                  </button>
                </>
              )}
              <button 
                onClick={handleLogout}
                className="px-3 py-1 bg-destructive text-destructive-foreground rounded text-sm"
                data-testid="nav-logout"
              >
                लॉगआउट
              </button>
            </div>
          )}
          
          {renderCurrentView()}
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
