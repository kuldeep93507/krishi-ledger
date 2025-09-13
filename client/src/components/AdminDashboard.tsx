import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tractor, Users, FileText, IndianRupee } from "lucide-react";

export default function AdminDashboard() {
  //todo: remove mock functionality
  const dashboardStats = {
    totalFarmers: 24,
    totalServices: 156,
    pendingAmount: 75000,
    totalInvoices: 48
  };

  const handleAddFarmer = () => {
    console.log('Add Farmer clicked');
    window.location.href = '/admin/add-farmer';
  };

  const handleAddService = () => {
    console.log('Add Service clicked');
    window.location.href = '/admin/add-service';
  };

  const handleViewEntries = () => {
    console.log('View Entries clicked');
    window.location.href = '/admin/entries';
  };

  const handleGenerateInvoice = () => {
    console.log('Generate Invoice clicked');
    window.location.href = '/admin/invoices';
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">एडमिन डैशबोर्ड</h1>
          <p className="text-muted-foreground">ट्रैक्टर सेवा प्रबंधन</p>
        </div>
        <div className="flex items-center gap-2">
          <Tractor className="w-8 h-8 text-primary" />
          <span className="text-xl font-semibold">Pensiya Farm</span>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover-elevate">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">कुल किसान</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-farmers">{dashboardStats.totalFarmers}</div>
            <p className="text-xs text-muted-foreground">रजिस्टर्ड किसान</p>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">कुल सेवाएं</CardTitle>
            <Tractor className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-services">{dashboardStats.totalServices}</div>
            <p className="text-xs text-muted-foreground">पूरी की गई सेवाएं</p>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">बकाया राशि</CardTitle>
            <IndianRupee className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive" data-testid="text-pending-amount">₹{dashboardStats.pendingAmount.toLocaleString('hi-IN')}</div>
            <p className="text-xs text-muted-foreground">बकाया भुगतान</p>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">कुल इनवॉइस</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-invoices">{dashboardStats.totalInvoices}</div>
            <p className="text-xs text-muted-foreground">जेनरेट किए गए</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>त्वरित कार्य</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button 
              className="flex flex-col items-center gap-2 h-auto py-4" 
              onClick={handleAddFarmer}
              data-testid="button-add-farmer"
            >
              <Users className="w-6 h-6" />
              <span>नया किसान जोड़ें</span>
            </Button>
            <Button 
              className="flex flex-col items-center gap-2 h-auto py-4" 
              onClick={handleAddService}
              data-testid="button-add-service"
            >
              <Tractor className="w-6 h-6" />
              <span>सेवा जोड़ें</span>
            </Button>
            <Button 
              className="flex flex-col items-center gap-2 h-auto py-4" 
              onClick={handleViewEntries}
              data-testid="button-view-entries"
            >
              <FileText className="w-6 h-6" />
              <span>एंट्री देखें</span>
            </Button>
            <Button 
              className="flex flex-col items-center gap-2 h-auto py-4" 
              onClick={handleGenerateInvoice}
              data-testid="button-generate-invoice"
            >
              <IndianRupee className="w-6 h-6" />
              <span>इनवॉइस बनाएं</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}