import { Switch, Route, Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tractor, Users, FileText, IndianRupee, Settings, LogOut, BarChart3 } from "lucide-react";
import AdminDashboard from "@/components/AdminDashboard";
import AddFarmerForm from "@/components/AddFarmerForm";
import AddServiceForm from "@/components/AddServiceForm";
import FarmerList from "@/components/FarmerList";
import FarmerProfile from "@/components/FarmerProfile";
import ServiceEntries from "@/components/ServiceEntries";
import InvoiceGenerator from "@/components/InvoiceGenerator";
import MonthlyReports from "@/components/MonthlyReports";

export default function AdminPanel() {
  const [location, setLocation] = useLocation();
  
  const currentPage = location.replace('/admin', '') || '/dashboard';
  
  const navigation = [
    { path: '/dashboard', icon: Tractor, label: 'डैशबोर्ड' },
    { path: '/farmers', icon: Users, label: 'किसान सूची' },
    { path: '/add-farmer', icon: Users, label: 'नया किसान' },
    { path: '/add-service', icon: FileText, label: 'नई सेवा' },
    { path: '/entries', icon: FileText, label: 'सेवा एंट्री' },
    { path: '/invoices', icon: IndianRupee, label: 'इनवॉइस' },
    { path: '/reports', icon: BarChart3, label: 'मासिक रिपोर्ट' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
      <header className="border-b bg-card">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Tractor className="w-8 h-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold">Pensiya Farm - एडमिन पैनल</h1>
              <p className="text-sm text-muted-foreground">ट्रैक्टर सेवा प्रबंधन</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              सेटिंग्स
            </Button>
            <Button variant="ghost" size="sm">
              <LogOut className="w-4 h-4 mr-2" />
              लॉगआउट
            </Button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="border-b bg-card">
        <div className="flex px-6 overflow-x-auto">
          {navigation.map(({ path, icon: Icon, label }) => {
            const isActive = currentPage === path || (currentPage === '/' && path === '/dashboard');
            return (
              <Link
                key={path}
                href={`/admin${path}`}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors hover-elevate
                  ${
                    isActive
                      ? 'border-primary text-primary'
                      : 'border-transparent text-muted-foreground hover:text-foreground'
                  }
                `}
                data-testid={`nav-${path.replace('/', '')}`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        <Switch>
          <Route path="/admin/dashboard" component={AdminDashboard} />
          <Route path="/admin/farmers" component={FarmerList} />
          <Route path="/admin/farmer/:id">
            {(params) => (
              <FarmerProfile 
                farmerId={params.id}
              />
            )}
          </Route>
          <Route path="/admin/add-farmer" component={() => (
            <AddFarmerForm 
              onBack={() => setLocation('/admin/farmers')}
              onSave={(farmer) => {
                console.log('Farmer saved:', farmer);
                setLocation('/admin/farmers');
              }}
            />
          )} />
          <Route path="/admin/add-service" component={() => (
            <AddServiceForm 
              onBack={() => setLocation('/admin/entries')}
              onSave={(service) => {
                console.log('Service saved:', service);
                setLocation('/admin/entries');
              }}
            />
          )} />
          <Route path="/admin/entries" component={ServiceEntries} />
          <Route path="/admin/invoices" component={InvoiceGenerator} />
          <Route path="/admin/reports" component={MonthlyReports} />
          <Route path="/admin" component={AdminDashboard} />
        </Switch>
      </main>
    </div>
  );
}