import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { IndianRupee, FileText, Download, Calendar, User } from "lucide-react";
import { useState } from "react";

export default function InvoiceGenerator() {
  //todo: remove mock functionality
  const [selectedFarmer, setSelectedFarmer] = useState('');
  
  const farmers = [
    {
      id: '1',
      name: 'राम कुमार',
      mobile: '9876543210',
      unpaidServices: [
        { id: 1, serviceName: 'खेत की जुताई', date: '2025-04-12', amount: 1000 },
        { id: 5, serviceName: 'थ्रेसिंग', date: '2025-04-28', amount: 1375 }
      ],
      totalPending: 2375
    },
    {
      id: '3',
      name: 'गीता देवी',
      mobile: '7654321098',
      unpaidServices: [
        { id: 3, serviceName: 'खाद का छिड़काव', date: '2025-04-20', amount: 900 }
      ],
      totalPending: 900
    }
  ];

  const selectedFarmerData = farmers.find(f => f.id === selectedFarmer);

  const handleGeneratePDF = () => {
    if (!selectedFarmerData) return;
    console.log('Generating PDF for:', selectedFarmerData.name);
    // Here would be actual PDF generation logic
    alert(`${selectedFarmerData.name} के लिए इनवॉइस PDF बनाई जा रही है...`);
  };

  const handleMarkAsPaid = (serviceId: number) => {
    console.log('Mark as paid:', serviceId);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">इनवॉइस जेनरेटर</h1>
          <p className="text-muted-foreground">किसानों के लिए बकाया भुगतान का बिल बनाएं</p>
        </div>
      </div>

      {/* Farmer Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            किसान चुनें
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Select value={selectedFarmer} onValueChange={setSelectedFarmer}>
              <SelectTrigger data-testid="select-farmer-invoice">
                <SelectValue placeholder="किसान चुनें जिसका बिल बनाना है" />
              </SelectTrigger>
              <SelectContent>
                {farmers.map(farmer => (
                  <SelectItem key={farmer.id} value={farmer.id}>
                    <div className="flex justify-between items-center w-full">
                      <span>{farmer.name}</span>
                      <Badge variant="destructive" className="ml-2">
                        ₹{farmer.totalPending.toLocaleString('hi-IN')}
                      </Badge>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            {farmers.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <FileText className="w-12 h-12 mx-auto mb-4" />
                <p>कोई बकाया भुगतान नहीं है</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Invoice Preview */}
      {selectedFarmerData && (
        <Card>
          <CardHeader className="bg-primary/5">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-6 h-6 text-primary" />
                <div>
                  <h2 className="text-xl">{selectedFarmerData.name} - इनवॉइस</h2>
                  <p className="text-sm text-muted-foreground">मोबाइल: {selectedFarmerData.mobile}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">कुल बकाया</p>
                <p className="text-2xl font-bold text-destructive" data-testid="text-invoice-total">
                  ₹{selectedFarmerData.totalPending.toLocaleString('hi-IN')}
                </p>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">सेवा विवरण</h3>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  तारीख: {new Date().toLocaleDateString('hi-IN')}
                </p>
              </div>
              
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-muted/50 p-3 grid grid-cols-4 gap-4 font-medium text-sm border-b">
                  <div>सेवा</div>
                  <div>तारीख</div>
                  <div>राशि</div>
                  <div>कार्य</div>
                </div>
                
                {selectedFarmerData.unpaidServices.map((service, index) => (
                  <div key={service.id} className={`p-3 grid grid-cols-4 gap-4 text-sm ${index !== selectedFarmerData.unpaidServices.length - 1 ? 'border-b' : ''}`}>
                    <div data-testid={`text-service-${service.id}`}>{service.serviceName}</div>
                    <div data-testid={`text-service-date-${service.id}`}>
                      {new Date(service.date).toLocaleDateString('hi-IN')}
                    </div>
                    <div className="font-semibold" data-testid={`text-service-amount-${service.id}`}>
                      ₹{service.amount.toLocaleString('hi-IN')}
                    </div>
                    <div>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => handleMarkAsPaid(service.id)}
                        data-testid={`button-mark-paid-${service.id}`}
                      >
                        भुगतान मार्क करें
                      </Button>
                    </div>
                  </div>
                ))}
                
                <div className="bg-primary/5 p-3 flex justify-between items-center font-semibold">
                  <span>कुल राशि:</span>
                  <span className="text-lg">₹{selectedFarmerData.totalPending.toLocaleString('hi-IN')}</span>
                </div>
              </div>
              
              <div className="flex gap-4 justify-center pt-4">
                <Button 
                  onClick={handleGeneratePDF} 
                  className="flex items-center gap-2"
                  data-testid="button-generate-pdf"
                >
                  <Download className="w-4 h-4" />
                  PDF इनवॉइस डाउनलोड करें
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent Invoices */}
      <Card>
        <CardHeader>
          <CardTitle>हाल की इनवॉइस</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { farmer: 'श्याम सिंह', amount: 1200, date: '2025-04-10' },
              { farmer: 'मोहन लाल', amount: 1800, date: '2025-04-08' },
              { farmer: 'राज कुमार', amount: 2200, date: '2025-04-05' }
            ].map((invoice, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">{invoice.farmer}</p>
                  <p className="text-sm text-muted-foreground">{new Date(invoice.date).toLocaleDateString('hi-IN')}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">₹{invoice.amount.toLocaleString('hi-IN')}</p>
                  <Badge variant="default" className="text-xs">भुगतान हो गया</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}