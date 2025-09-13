import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { 
  User, 
  Phone, 
  Calendar, 
  Tractor, 
  IndianRupee, 
  Download, 
  ArrowLeft, 
  Clock, 
  Filter,
  FileText,
  Camera,
  Check,
  X,
  Edit,
  Trash2
} from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

interface FarmerProfileProps {
  farmerId: string;
  onBack?: () => void;
}

interface Service {
  id: number;
  serviceName: string;
  date: string;
  hours: number;
  rate: number;
  total: number;
  status: string;
  photo: string;
  location: string;
  workDescription: string;
  fieldArea?: string;
  fieldUnit?: string;
}

export default function FarmerProfile({ farmerId, onBack }: FarmerProfileProps) {
  //todo: remove mock functionality
  const [dateFilter, setDateFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [, setLocation] = useLocation();
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [editFormData, setEditFormData] = useState({
    serviceName: '',
    date: '',
    hours: 0,
    rate: 0,
    status: '',
    location: '',
    workDescription: '',
    fieldArea: '',
    fieldUnit: ''
  });
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  
  // Mock farmer data - would come from API
  const farmer = {
    id: farmerId,
    name: 'राम कुमार',
    mobile: '9876543210',
    joinedDate: '2024-01-15',
    totalServices: 12,
    pendingAmount: 2500,
    paidAmount: 15000,
    status: 'सक्रिय'
  };

  const [services, setServices] = useState<Service[]>([
    {
      id: 1,
      serviceName: 'खेत की जुताई',
      date: '2025-04-12',
      hours: 2,
      rate: 500,
      total: 1000,
      status: 'बकाया',
      photo: 'plowing1.jpg',
      location: 'खेत नं. 1',
      workDescription: 'गेहूं की बुआई के लिए खेत की गहरी जुताई की गई। मिट्टी को अच्छे से तैयार किया गया।',
      fieldArea: '2',
      fieldUnit: 'एकड़'
    },
    {
      id: 2,
      serviceName: 'बीज बुआई',
      date: '2025-04-08',
      hours: 3,
      rate: 400,
      total: 1200,
      status: 'भुगतान हो गया',
      photo: 'seeding1.jpg',
      location: 'खेत नं. 2',
      workDescription: 'गेहूं के बीज की बुआई की गई। सभी लाइनों में उचित दूरी रखी गई।',
      fieldArea: '1.5',
      fieldUnit: 'एकड़'
    },
    {
      id: 3,
      serviceName: 'खाद का छिड़काव',
      date: '2025-03-25',
      hours: 1.5,
      rate: 600,
      total: 900,
      status: 'भुगतान हो गया',
      photo: 'fertilizer1.jpg',
      location: 'खेत नं. 1',
      workDescription: 'खेत में यूरिया और DAP खाद का छिड़काव किया गया। सभी क्षेत्र में समान रूप से फैलाया गया।',
      fieldArea: '1',
      fieldUnit: 'एकड़'
    },
    {
      id: 4,
      serviceName: 'फसल की कटाई',
      date: '2025-03-20',
      hours: 4,
      rate: 450,
      total: 1800,
      status: 'भुगतान हो गया',
      photo: 'harvesting1.jpg',
      location: 'खेत नं. 3',
      workDescription: 'गेहूं की फसल की कटाई की गई। सभी फसल साफ-सुथरी के साथ काटी गई।',
      fieldArea: '2.5',
      fieldUnit: 'एकड़'
    },
    {
      id: 5,
      serviceName: 'थ्रेसिंग',
      date: '2025-03-15',
      hours: 2.5,
      rate: 550,
      total: 1375,
      status: 'भुगतान हो गया',
      photo: 'threshing1.jpg',
      location: 'खेत नं. 2',
      workDescription: 'कटी हुई फसल की थ्रेसिंग की गई। दाने और भूसा अलग करने का काम पूरा किया गया।',
      fieldArea: '1.5',
      fieldUnit: 'एकड़'
    }
  ]);

  const filteredServices = services.filter(service => {
    if (statusFilter !== 'all' && service.status !== statusFilter) return false;
    if (dateFilter !== 'all') {
      const serviceDate = new Date(service.date);
      const now = new Date();
      
      switch (dateFilter) {
        case 'thisMonth':
          return serviceDate.getMonth() === now.getMonth() && serviceDate.getFullYear() === now.getFullYear();
        case 'lastMonth':
          const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1);
          return serviceDate.getMonth() === lastMonth.getMonth() && serviceDate.getFullYear() === lastMonth.getFullYear();
        case 'last3Months':
          const threeMonthsAgo = new Date(now.getTime() - (90 * 24 * 60 * 60 * 1000));
          return serviceDate >= threeMonthsAgo;
      }
    }
    return true;
  });

  const handleDownloadReport = (format: 'pdf' | 'excel') => {
    console.log(`Downloading ${format} report for farmer:`, farmer.name);
    alert(`${farmer.name} की ${format.toUpperCase()} रिपोर्ट डाउनलोड हो रही है...`);
  };

  const handleCall = () => {
    console.log('Calling farmer:', farmer.mobile);
  };

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      setLocation('/admin/farmers');
    }
  };

  const handleEditService = (serviceId: number) => {
    const service = services.find(s => s.id === serviceId);
    if (service) {
      setEditingService(service);
      setEditFormData({
        serviceName: service.serviceName,
        date: service.date,
        hours: service.hours,
        rate: service.rate,
        status: service.status,
        location: service.location,
        workDescription: service.workDescription,
        fieldArea: service.fieldArea || '',
        fieldUnit: service.fieldUnit || 'एकड़'
      });
      setIsEditDialogOpen(true);
    }
  };

  const handleSaveServiceEdit = () => {
    if (editingService) {
      const updatedTotal = editFormData.hours * editFormData.rate;
      setServices(prev => prev.map(service => 
        service.id === editingService.id 
          ? { ...service, ...editFormData, total: updatedTotal }
          : service
      ));
      setIsEditDialogOpen(false);
      setEditingService(null);
      console.log('Service updated:', editingService.id, editFormData);
    }
  };

  const handleDeleteService = (serviceId: number) => {
    setServices(prev => prev.filter(service => service.id !== serviceId));
    console.log('Service deleted:', serviceId);
  };

  const totalFilteredPending = filteredServices.filter(s => s.status === 'बकाया').reduce((sum, s) => sum + s.total, 0);
  const totalFilteredPaid = filteredServices.filter(s => s.status === 'भुगतान हो गया').reduce((sum, s) => sum + s.total, 0);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={handleBack}
          data-testid="button-back"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          वापस
        </Button>
        <div>
          <h1 className="text-3xl font-bold">किसान प्रोफ़ाइल</h1>
          <p className="text-muted-foreground">व्यक्तिगत सेवा इतिहास और रिपोर्ट्स</p>
        </div>
      </div>

      {/* Farmer Info Card */}
      <Card className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-950 dark:to-green-900">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-primary" />
              </div>
              <div>
                <CardTitle className="text-2xl" data-testid="text-farmer-name">{farmer.name}</CardTitle>
                <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Phone className="w-3 h-3" />
                    {farmer.mobile}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    जुड़े: {new Date(farmer.joinedDate).toLocaleDateString('hi-IN')}
                  </span>
                  <Badge variant="default">{farmer.status}</Badge>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                onClick={handleCall}
                data-testid="button-call-farmer"
              >
                <Phone className="w-4 h-4 mr-2" />
                कॉल करें
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleDownloadReport('pdf')}
                data-testid="button-download-pdf"
              >
                <Download className="w-4 h-4 mr-2" />
                PDF रिपोर्ट
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleDownloadReport('excel')}
                data-testid="button-download-excel"
              >
                <Download className="w-4 h-4 mr-2" />
                Excel रिपोर्ट
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">कुल सेवाएं</CardTitle>
            <Tractor className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-services">{farmer.totalServices}</div>
            <p className="text-xs text-muted-foreground">सभी सेवाएं</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">बकाया राशि</CardTitle>
            <IndianRupee className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive" data-testid="text-pending-amount">₹{farmer.pendingAmount.toLocaleString('hi-IN')}</div>
            <p className="text-xs text-muted-foreground">बकाया भुगतान</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">चुकाई गई राशि</CardTitle>
            <IndianRupee className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600" data-testid="text-paid-amount">₹{farmer.paidAmount.toLocaleString('hi-IN')}</div>
            <p className="text-xs text-muted-foreground">चुकाया गया</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">कुल कारोबार</CardTitle>
            <IndianRupee className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600" data-testid="text-total-business">₹{(farmer.pendingAmount + farmer.paidAmount).toLocaleString('hi-IN')}</div>
            <p className="text-xs text-muted-foreground">कुल कारोबार</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">समयावधि फ़िल्टर</label>
              <Select value={dateFilter} onValueChange={setDateFilter}>
                <SelectTrigger data-testid="select-date-filter">
                  <Calendar className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">सभी समय</SelectItem>
                  <SelectItem value="thisMonth">इस महीने</SelectItem>
                  <SelectItem value="lastMonth">पिछले महीने</SelectItem>
                  <SelectItem value="last3Months">पिछले 3 महीने</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">स्थिति फ़िल्टर</label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger data-testid="select-status-filter">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">सभी स्थिति</SelectItem>
                  <SelectItem value="बकाया">बकाया</SelectItem>
                  <SelectItem value="भुगतान हो गया">भुगतान हो गया</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-end gap-2">
              <div className="text-sm">
                <p className="font-medium text-muted-foreground">फ़िल्टर किए गए परिणाम:</p>
                <div className="flex gap-4 mt-1">
                  <span className="text-destructive font-semibold">बकाया: ₹{totalFilteredPending.toLocaleString('hi-IN')}</span>
                  <span className="text-green-600 font-semibold">चुकाया: ₹{totalFilteredPaid.toLocaleString('hi-IN')}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Services History */}
      <Card>
        <CardHeader>
          <CardTitle>सेवा इतिहास ({filteredServices.length} रिकॉर्ड)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredServices.map((service) => (
              <Card key={service.id} className="hover-elevate">
                <CardContent className="p-4">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold text-lg" data-testid={`text-service-name-${service.id}`}>{service.serviceName}</h3>
                        <Badge 
                          variant={service.status === 'भुगतान हो गया' ? 'default' : 'destructive'}
                          data-testid={`badge-status-${service.id}`}
                          className="flex items-center gap-1"
                        >
                          {service.status === 'भुगतान हो गया' ? 
                            <Check className="w-3 h-3" /> : 
                            <X className="w-3 h-3" />
                          } 
                          {service.status}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                        <div>
                          <p className="text-muted-foreground flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> तारीख
                          </p>
                          <p className="font-medium" data-testid={`text-date-${service.id}`}>
                            {new Date(service.date).toLocaleDateString('hi-IN')}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground flex items-center gap-1">
                            <Clock className="w-3 h-3" /> घंटे
                          </p>
                          <p className="font-medium" data-testid={`text-hours-${service.id}`}>{service.hours} घंटे</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground flex items-center gap-1">
                            <IndianRupee className="w-3 h-3" /> दर
                          </p>
                          <p className="font-medium" data-testid={`text-rate-${service.id}`}>₹{service.rate}/घंटा</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">स्थान</p>
                          <p className="font-medium" data-testid={`text-location-${service.id}`}>{service.location}</p>
                        </div>
                      </div>
                      
                      {/* Work Description और Field Info */}
                      <div className="space-y-3">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground mb-1">कार्य विवरण:</p>
                          <p className="text-sm bg-muted/50 p-2 rounded-md" data-testid={`text-work-desc-${service.id}`}>
                            {service.workDescription}
                          </p>
                        </div>
                        
                        {service.fieldArea && service.fieldUnit && (
                          <div>
                            <p className="text-sm font-medium text-muted-foreground mb-1">क्षेत्रफल:</p>
                            <p className="text-sm font-medium" data-testid={`text-field-area-${service.id}`}>
                              {service.fieldArea} {service.fieldUnit}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex flex-col justify-between items-end gap-2">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">कुल राशि</p>
                        <p className="text-2xl font-bold" data-testid={`text-total-${service.id}`}>₹{service.total}</p>
                      </div>
                      
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                        <Camera className="w-4 h-4" />
                        <span>फोटो उपलब्ध</span>
                      </div>
                      
                      {/* Edit/Delete Actions */}
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleEditService(service.id)}
                          data-testid={`button-edit-service-${service.id}`}
                        >
                          <Edit className="w-3 h-3 mr-1" />
                          सम्पादित करें
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              data-testid={`button-delete-service-${service.id}`}
                            >
                              <Trash2 className="w-3 h-3 mr-1" />
                              डिलीट करें
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>सेवा रिकॉर्ड डिलीट करें?</AlertDialogTitle>
                              <AlertDialogDescription>
                                क्या आप वाकई <strong>{service.serviceName}</strong> सेवा रिकॉर्ड को डिलीट करना चाहते हैं? 
                                यह एक्शन को वापस नहीं किया जा सकता।
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>रद्द करें</AlertDialogCancel>
                              <AlertDialogAction 
                                onClick={() => handleDeleteService(service.id)}
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                              >
                                हां, डिलीट करें
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {filteredServices.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">कोई सेवा रिकॉर्ड नहीं मिला</h3>
              <p className="text-muted-foreground">चुने गए फ़िल्टर के अनुसार कोई सेवा नहीं मिली</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Edit Service Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>सेवा रिकॉर्ड संपादित करें</DialogTitle>
            <DialogDescription>
              सेवा की जानकारी को अपडेट करें। सभी फ़ील्ड भरना आवश्यक है।
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4 max-h-[400px] overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-service-name">सेवा का नाम</Label>
                <Input
                  id="edit-service-name"
                  value={editFormData.serviceName}
                  onChange={(e) => setEditFormData(prev => ({...prev, serviceName: e.target.value}))}
                  placeholder="सेवा का नाम"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="edit-date">तारीख</Label>
                <Input
                  id="edit-date"
                  type="date"
                  value={editFormData.date}
                  onChange={(e) => setEditFormData(prev => ({...prev, date: e.target.value}))}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-hours">घंटे</Label>
                <Input
                  id="edit-hours"
                  type="number"
                  min="0"
                  step="0.5"
                  value={editFormData.hours}
                  onChange={(e) => setEditFormData(prev => ({...prev, hours: parseFloat(e.target.value) || 0}))}
                  placeholder="घंटे"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="edit-rate">दर (₹/घंटा)</Label>
                <Input
                  id="edit-rate"
                  type="number"
                  min="0"
                  value={editFormData.rate}
                  onChange={(e) => setEditFormData(prev => ({...prev, rate: parseInt(e.target.value) || 0}))}
                  placeholder="दर प्रति घंटा"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="edit-status">स्थिति</Label>
                <Select value={editFormData.status} onValueChange={(value) => setEditFormData(prev => ({...prev, status: value}))}>
                  <SelectTrigger>
                    <SelectValue placeholder="स्थिति चुनें" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="बकाया">बकाया</SelectItem>
                    <SelectItem value="भुगतान हो गया">भुगतान हो गया</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-location">स्थान</Label>
                <Input
                  id="edit-location"
                  value={editFormData.location}
                  onChange={(e) => setEditFormData(prev => ({...prev, location: e.target.value}))}
                  placeholder="खेत का स्थान"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-2">
                  <Label htmlFor="edit-field-area">क्षेत्रफल</Label>
                  <Input
                    id="edit-field-area"
                    value={editFormData.fieldArea}
                    onChange={(e) => setEditFormData(prev => ({...prev, fieldArea: e.target.value}))}
                    placeholder="जैसे: 2"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-field-unit">इकाई</Label>
                  <Select value={editFormData.fieldUnit} onValueChange={(value) => setEditFormData(prev => ({...prev, fieldUnit: value}))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="किला">किला</SelectItem>
                      <SelectItem value="कनाल">कनाल</SelectItem>
                      <SelectItem value="एकड़">एकड़</SelectItem>
                      <SelectItem value="बीघा">बीघा</SelectItem>
                      <SelectItem value="हेक्टेयर">हेक्टेयर</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="edit-work-description">कार्य विवरण</Label>
              <Textarea
                id="edit-work-description"
                value={editFormData.workDescription}
                onChange={(e) => setEditFormData(prev => ({...prev, workDescription: e.target.value}))}
                placeholder="किया गया कार्य का विस्तृत विवरण..."
                rows={3}
              />
            </div>
            
            {editFormData.hours > 0 && editFormData.rate > 0 && (
              <div className="p-4 bg-muted rounded-md">
                <div className="flex justify-between items-center">
                  <span className="font-medium">कुल राशि:</span>
                  <span className="text-lg font-bold">₹{(editFormData.hours * editFormData.rate).toLocaleString('hi-IN')}</span>
                </div>
              </div>
            )}
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              रद्द करें
            </Button>
            <Button onClick={handleSaveServiceEdit}>
              सेव करें
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}