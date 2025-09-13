import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Tractor, IndianRupee, Clock, Camera, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

export default function FarmerDashboard() {
  //todo: remove mock functionality
  const farmerStats = {
    pendingAmount: 5000,
    paidAmount: 20000,
    totalServices: 6,
    totalInvoices: 3
  };

  const services = [
    {
      id: 1,
      serviceName: "खेत की जुताई",
      date: "12 अप्रैल 2025",
      hours: 2,
      rate: 500,
      total: 1000,
      status: "बकाया",
      photo: "/placeholder-field.jpg"
    },
    {
      id: 2,
      serviceName: "बीज बुआई",
      date: "15 अप्रैल 2025",
      hours: 3,
      rate: 400,
      total: 1200,
      status: "भुगतान हो गया",
      photo: "/placeholder-seeding.jpg"
    },
    {
      id: 3,
      serviceName: "खाद का छिड़काव",
      date: "20 अप्रैल 2025",
      hours: 1.5,
      rate: 600,
      total: 900,
      status: "बकाया",
      photo: "/placeholder-fertilizer.jpg"
    }
  ];

  const [expandedServices, setExpandedServices] = useState<Set<number>>(new Set());

  const toggleService = (serviceId: number) => {
    const newExpanded = new Set(expandedServices);
    if (newExpanded.has(serviceId)) {
      newExpanded.delete(serviceId);
    } else {
      newExpanded.add(serviceId);
    }
    setExpandedServices(newExpanded);
  };

  const handleDownloadInvoice = () => {
    console.log('Download Invoice clicked');
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">किसान डैशबोर्ड</h1>
          <p className="text-muted-foreground">राजू किसान</p>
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
            <CardTitle className="text-sm font-medium">आपका बकाया</CardTitle>
            <IndianRupee className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive" data-testid="text-pending-amount">₹{farmerStats.pendingAmount.toLocaleString('hi-IN')}</div>
            <p className="text-xs text-muted-foreground">बकाया राशि</p>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">चुकाया गया</CardTitle>
            <IndianRupee className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600" data-testid="text-paid-amount">₹{farmerStats.paidAmount.toLocaleString('hi-IN')}</div>
            <p className="text-xs text-muted-foreground">भुगतान हो गया</p>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">सेवाएं</CardTitle>
            <Tractor className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-services">{farmerStats.totalServices}</div>
            <p className="text-xs text-muted-foreground">कुल सेवाएं</p>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">इनवॉइस</CardTitle>
            <IndianRupee className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-invoices">{farmerStats.totalInvoices}</div>
            <p className="text-xs text-muted-foreground">कुल बिल</p>
          </CardContent>
        </Card>
      </div>

      {/* Service History */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>सेवा का इतिहास</CardTitle>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleDownloadInvoice}
            data-testid="button-download-invoice"
          >
            <IndianRupee className="w-4 h-4 mr-2" />
            इनवॉइस डाउनलोड करें
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {services.map((service) => (
            <Collapsible key={service.id}>
              <CollapsibleTrigger asChild>
                <Card 
                  className="cursor-pointer hover-elevate"
                  onClick={() => toggleService(service.id)}
                  data-testid={`card-service-${service.id}`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Tractor className="w-6 h-6 text-primary" />
                        <div>
                          <h3 className="font-semibold">{service.serviceName}</h3>
                          <p className="text-sm text-muted-foreground">{service.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge 
                          variant={service.status === "भुगतान हो गया" ? "default" : "destructive"}
                          data-testid={`badge-status-${service.id}`}
                        >
                          {service.status === "भुगतान हो गया" ? "✓" : "✗"} {service.status}
                        </Badge>
                        <span className="font-bold">₹{service.total}</span>
                        {expandedServices.has(service.id) ? 
                          <ChevronUp className="w-4 h-4" /> : 
                          <ChevronDown className="w-4 h-4" />
                        }
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <Card className="mt-2">
                  <CardContent className="p-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          <span>घंटे: {service.hours}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <IndianRupee className="w-4 h-4 text-muted-foreground" />
                          <span>प्रति घंटा दर: ₹{service.rate}</span>
                        </div>
                        <div className="flex items-center gap-2 font-semibold">
                          <IndianRupee className="w-4 h-4 text-primary" />
                          <span>कुल: ₹{service.total}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-center">
                        <div className="flex items-center gap-2 p-3 border rounded-lg">
                          <Camera className="w-5 h-5 text-muted-foreground" />
                          <span className="text-sm">खेत की फोटो</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CollapsibleContent>
            </Collapsible>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}