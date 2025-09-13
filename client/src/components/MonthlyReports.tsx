import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CalendarDays, Download, TrendingUp, TrendingDown, IndianRupee, Tractor, Users, FileText, BarChart3 } from "lucide-react";
import { useState } from "react";

interface MonthlyData {
  month: string;
  year: number;
  totalRevenue: number;
  totalServices: number;
  activeFarmers: number;
  paidAmount: number;
  pendingAmount: number;
  newFarmers: number;
  topServices: Array<{ name: string; count: number; revenue: number }>;
  farmerBreakdown: Array<{ name: string; services: number; amount: number; status: 'active' | 'inactive' }>;
}

export default function MonthlyReports() {
  const [selectedMonth, setSelectedMonth] = useState('04-2025');
  
  // Mock data - todo: replace with real data
  const monthlyData: Record<string, MonthlyData> = {
    '04-2025': {
      month: 'अप्रैल',
      year: 2025,
      totalRevenue: 28650,
      totalServices: 15,
      activeFarmers: 4,
      paidAmount: 18000,
      pendingAmount: 10650,
      newFarmers: 1,
      topServices: [
        { name: 'खेत की जुताई', count: 5, revenue: 12000 },
        { name: 'बीज बुआई', count: 3, revenue: 8000 },
        { name: 'फसल की कटाई', count: 4, revenue: 6500 },
        { name: 'खाद का छिड़काव', count: 2, revenue: 1800 },
        { name: 'थ्रेसिंग', count: 1, revenue: 350 }
      ],
      farmerBreakdown: [
        { name: 'राम कुमार', services: 6, amount: 8375, status: 'active' },
        { name: 'श्याम सिंह', services: 3, amount: 7200, status: 'active' },
        { name: 'गीता देवी', services: 4, amount: 9000, status: 'active' },
        { name: 'मोहन लाल', services: 2, amount: 4075, status: 'active' }
      ]
    },
    '03-2025': {
      month: 'मार्च',
      year: 2025,
      totalRevenue: 24200,
      totalServices: 12,
      activeFarmers: 3,
      paidAmount: 20000,
      pendingAmount: 4200,
      newFarmers: 0,
      topServices: [
        { name: 'खेत की जुताई', count: 4, revenue: 10000 },
        { name: 'बीज बुआई', count: 3, revenue: 7200 },
        { name: 'फसल की कटाई', count: 3, revenue: 5400 },
        { name: 'खाद का छिड़काव', count: 2, revenue: 1600 }
      ],
      farmerBreakdown: [
        { name: 'राम कुमार', services: 5, amount: 7500, status: 'active' },
        { name: 'श्याम सिंह', services: 4, amount: 8200, status: 'active' },
        { name: 'गीता देवी', services: 3, amount: 8500, status: 'active' }
      ]
    }
  };

  const currentData = monthlyData[selectedMonth];
  const previousMonth = selectedMonth === '04-2025' ? '03-2025' : '03-2025';
  const previousData = monthlyData[previousMonth];

  const revenueChange = currentData && previousData 
    ? ((currentData.totalRevenue - previousData.totalRevenue) / previousData.totalRevenue) * 100
    : 0;

  const servicesChange = currentData && previousData
    ? ((currentData.totalServices - previousData.totalServices) / previousData.totalServices) * 100
    : 0;

  const handleDownloadPDF = () => {
    if (!currentData) return;
    console.log('Downloading PDF report for:', currentData.month, currentData.year);
    alert(`${currentData.month} ${currentData.year} की PDF रिपोर्ट डाउनलोड हो रही है...`);
  };

  const handleDownloadExcel = () => {
    if (!currentData) return;
    console.log('Downloading Excel report for:', currentData.month, currentData.year);
    alert(`${currentData.month} ${currentData.year} की Excel रिपोर्ट डाउनलोड हो रही है...`);
  };

  if (!currentData) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <BarChart3 className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">कोई डेटा उपलब्ध नहीं</h3>
          <p className="text-muted-foreground">चुने गए महीने के लिए रिपोर्ट डेटा उपलब्ध नहीं है</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">मासिक रिपोर्ट</h1>
          <p className="text-muted-foreground">व्यापारिक प्रदर्शन की विस्तृत रिपोर्ट</p>
        </div>
        
        <div className="flex items-center gap-4">
          <Select value={selectedMonth} onValueChange={setSelectedMonth}>
            <SelectTrigger className="w-48" data-testid="select-report-month">
              <CalendarDays className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="04-2025">अप्रैल 2025</SelectItem>
              <SelectItem value="03-2025">मार्च 2025</SelectItem>
            </SelectContent>
          </Select>
          
          <div className="flex gap-2">
            <Button 
              onClick={handleDownloadPDF}
              data-testid="button-download-pdf"
            >
              <Download className="w-4 h-4 mr-2" />
              PDF
            </Button>
            <Button 
              variant="outline"
              onClick={handleDownloadExcel}
              data-testid="button-download-excel"
            >
              <Download className="w-4 h-4 mr-2" />
              Excel
            </Button>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover-elevate">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">कुल आय</CardTitle>
            <IndianRupee className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-revenue">
              ₹{currentData.totalRevenue.toLocaleString('hi-IN')}
            </div>
            <div className="flex items-center text-xs">
              {revenueChange >= 0 ? (
                <TrendingUp className="w-3 h-3 text-green-600 mr-1" />
              ) : (
                <TrendingDown className="w-3 h-3 text-red-600 mr-1" />
              )}
              <span className={revenueChange >= 0 ? "text-green-600" : "text-red-600"}>
                {Math.abs(revenueChange).toFixed(1)}%
              </span>
              <span className="text-muted-foreground ml-1">पिछले महीने से</span>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">कुल सेवाएं</CardTitle>
            <Tractor className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-services">
              {currentData.totalServices}
            </div>
            <div className="flex items-center text-xs">
              {servicesChange >= 0 ? (
                <TrendingUp className="w-3 h-3 text-green-600 mr-1" />
              ) : (
                <TrendingDown className="w-3 h-3 text-red-600 mr-1" />
              )}
              <span className={servicesChange >= 0 ? "text-green-600" : "text-red-600"}>
                {Math.abs(servicesChange).toFixed(1)}%
              </span>
              <span className="text-muted-foreground ml-1">पिछले महीने से</span>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">सक्रिय किसान</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-active-farmers">
              {currentData.activeFarmers}
            </div>
            <p className="text-xs text-muted-foreground">
              +{currentData.newFarmers} नए किसान
            </p>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">भुगतान दर</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-payment-rate">
              {Math.round((currentData.paidAmount / currentData.totalRevenue) * 100)}%
            </div>
            <p className="text-xs text-muted-foreground">
              ₹{currentData.pendingAmount.toLocaleString('hi-IN')} बकाया
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Services */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Tractor className="w-5 h-5" />
              लोकप्रिय सेवाएं
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {currentData.topServices.map((service, index) => (
                <div key={service.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-medium">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium" data-testid={`text-service-name-${index}`}>
                        {service.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {service.count} बार सेवा दी गई
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold" data-testid={`text-service-revenue-${index}`}>
                      ₹{service.revenue.toLocaleString('hi-IN')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Payment Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <IndianRupee className="w-5 h-5" />
              भुगतान विश्लेषण
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-green-50 dark:bg-green-950 rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground">चुकाई गई राशि</p>
                  <p className="text-2xl font-bold text-green-600" data-testid="text-paid-amount">
                    ₹{currentData.paidAmount.toLocaleString('hi-IN')}
                  </p>
                </div>
                <Badge variant="default" className="bg-green-600">
                  {Math.round((currentData.paidAmount / currentData.totalRevenue) * 100)}%
                </Badge>
              </div>
              
              <div className="flex justify-between items-center p-4 bg-red-50 dark:bg-red-950 rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground">बकाया राशि</p>
                  <p className="text-2xl font-bold text-red-600" data-testid="text-pending-amount">
                    ₹{currentData.pendingAmount.toLocaleString('hi-IN')}
                  </p>
                </div>
                <Badge variant="destructive">
                  {Math.round((currentData.pendingAmount / currentData.totalRevenue) * 100)}%
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Farmer Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            किसान विश्लेषण
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {currentData.farmerBreakdown.map((farmer, index) => (
              <div key={farmer.name} className="flex items-center justify-between p-4 border rounded-lg hover-elevate">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium" data-testid={`text-farmer-name-${index}`}>
                      {farmer.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {farmer.services} सेवाएं
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="font-semibold" data-testid={`text-farmer-amount-${index}`}>
                      ₹{farmer.amount.toLocaleString('hi-IN')}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      औसत: ₹{Math.round(farmer.amount / farmer.services).toLocaleString('hi-IN')}/सेवा
                    </p>
                  </div>
                  <Badge variant={farmer.status === 'active' ? 'default' : 'secondary'}>
                    {farmer.status === 'active' ? 'सक्रिय' : 'निष्क्रिय'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}