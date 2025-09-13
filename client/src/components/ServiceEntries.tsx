import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Tractor, Search, Filter, Edit, Trash2, Plus, Calendar, Clock, IndianRupee } from "lucide-react";
import { useState } from "react";

interface Service {
  id: number;
  farmer: string;
  mobile: string;
  serviceName: string;
  date: string;
  hours: number;
  rate: number;
  total: number;
  status: string;
  photo: string;
}

export default function ServiceEntries() {
  //todo: remove mock functionality
  const [services, setServices] = useState<Service[]>([
    {
      id: 1,
      farmer: 'राम कुमार',
      mobile: '9876543210',
      serviceName: 'खेत की जुताई',
      date: '2025-04-12',
      hours: 2,
      rate: 500,
      total: 1000,
      status: 'बकाया',
      photo: 'field-plowing.jpg'
    },
    {
      id: 2,
      farmer: 'श्याम सिंह',
      mobile: '9123456789',
      serviceName: 'बीज बुआई',
      date: '2025-04-15',
      hours: 3,
      rate: 400,
      total: 1200,
      status: 'भुगतान हो गया',
      photo: 'seeding.jpg'
    },
    {
      id: 3,
      farmer: 'गीता देवी',
      mobile: '9988776655',
      serviceName: 'खाद का छिड़काव',
      date: '2025-04-20',
      hours: 1.5,
      rate: 600,
      total: 900,
      status: 'बकाया',
      photo: 'fertilizer.jpg'
    },
    {
      id: 4,
      farmer: 'मोहन लाल',
      mobile: '9555443322',
      serviceName: 'फसल की कटाई',
      date: '2025-04-25',
      hours: 4,
      rate: 450,
      total: 1800,
      status: 'भुगतान हो गया',
      photo: 'harvesting.jpg'
    },
    {
      id: 5,
      farmer: 'राम कुमार',
      mobile: '9876543210',
      serviceName: 'थ्रेसिंग',
      date: '2025-04-28',
      hours: 2.5,
      rate: 550,
      total: 1375,
      status: 'बकाया',
      photo: 'threshing.jpg'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('सभी');
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [editFormData, setEditFormData] = useState({
    farmer: '',
    serviceName: '',
    date: '',
    hours: 0,
    rate: 0,
    status: ''
  });
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const filteredServices = services.filter(service => {
    const matchesSearch = service.farmer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.serviceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.mobile.includes(searchTerm);
    const matchesStatus = statusFilter === 'सभी' || service.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalPending = services.filter(s => s.status === 'बकाया').reduce((sum, s) => sum + s.total, 0);
  const totalPaid = services.filter(s => s.status === 'भुगतान हो गया').reduce((sum, s) => sum + s.total, 0);

  const handleEdit = (serviceId: number) => {
    const service = services.find(s => s.id === serviceId);
    if (service) {
      setEditingService(service);
      setEditFormData({
        farmer: service.farmer,
        serviceName: service.serviceName,
        date: service.date,
        hours: service.hours,
        rate: service.rate,
        status: service.status
      });
      setIsEditDialogOpen(true);
    }
  };

  const handleSaveEdit = () => {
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

  const handleDelete = (serviceId: number) => {
    setServices(prev => prev.filter(service => service.id !== serviceId));
    console.log('Service deleted:', serviceId);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">सेवा एंट्री</h1>
          <p className="text-muted-foreground">सभी सेवा रिकॉर्ड की सूची</p>
        </div>
        <Button asChild data-testid="button-add-service">
          <a href="/admin/add-service">
            <Plus className="w-4 h-4 mr-2" />
            नई सेवा जोड़ें
          </a>
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">कुल सेवाएं</CardTitle>
            <Tractor className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-services">{services.length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">बकाया राशि</CardTitle>
            <IndianRupee className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive" data-testid="text-pending-total">₹{totalPending.toLocaleString('hi-IN')}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">चुकाई गई राशि</CardTitle>
            <IndianRupee className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600" data-testid="text-paid-total">₹{totalPaid.toLocaleString('hi-IN')}</div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="नाम, मोबाइल नंबर या सेवा खोजें..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="input-search-service"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48" data-testid="select-status-filter">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="सभी">सभी स्थितियां</SelectItem>
                <SelectItem value="बकाया">बकाया</SelectItem>
                <SelectItem value="भुगतान हो गया">भुगतान हो गया</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Services List */}
      <div className="space-y-4">
        {filteredServices.map((service) => (
          <Card key={service.id} className="hover-elevate">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-lg" data-testid={`text-service-name-${service.id}`}>{service.serviceName}</h3>
                    <Badge 
                      variant={service.status === 'भुगतान हो गया' ? 'default' : 'destructive'}
                      data-testid={`badge-status-${service.id}`}
                    >
                      {service.status === 'भुगतान हो गया' ? '✓' : '✗'} {service.status}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">किसान</p>
                      <p className="font-medium" data-testid={`text-farmer-${service.id}`}>{service.farmer}</p>
                      <p className="text-xs text-muted-foreground" data-testid={`text-mobile-${service.id}`}>{service.mobile}</p>
                    </div>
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
                  </div>
                </div>
                
                <div className="flex flex-col justify-between items-end gap-2">
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">कुल राशि</p>
                    <p className="text-2xl font-bold" data-testid={`text-total-${service.id}`}>₹{service.total}</p>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => handleEdit(service.id)}
                      data-testid={`button-edit-${service.id}`}
                    >
                      <Edit className="w-3 h-3" />
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          data-testid={`button-delete-${service.id}`}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>सेवा रिकॉर्ड डिलीट करें?</AlertDialogTitle>
                          <AlertDialogDescription>
                            क्या आप वाकई <strong>{service.farmer}</strong> के लिए <strong>{service.serviceName}</strong> 
                            सेवा रिकॉर्ड को डिलीट करना चाहते हैं? यह एक्शन को वापस नहीं किया जा सकता।
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>रद्द करें</AlertDialogCancel>
                          <AlertDialogAction 
                            onClick={() => handleDelete(service.id)}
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
        <Card>
          <CardContent className="text-center py-12">
            <Tractor className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">कोई सेवा रिकॉर्ड नहीं मिला</h3>
            <p className="text-muted-foreground mb-4">खोज की शर्तों को बदलने का प्रयास करें</p>
          </CardContent>
        </Card>
      )}

      {/* Edit Service Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>सेवा रिकॉर्ड संपादित करें</DialogTitle>
            <DialogDescription>
              सेवा की जानकारी को अपडेट करें। सभी फ़ील्ड भरना आवश्यक है।
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-farmer">किसान का नाम</Label>
                <Input
                  id="edit-farmer"
                  value={editFormData.farmer}
                  onChange={(e) => setEditFormData(prev => ({...prev, farmer: e.target.value}))}
                  placeholder="किसान का नाम"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="edit-service-name">सेवा का नाम</Label>
                <Input
                  id="edit-service-name"
                  value={editFormData.serviceName}
                  onChange={(e) => setEditFormData(prev => ({...prev, serviceName: e.target.value}))}
                  placeholder="सेवा का नाम"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-date">तारीख</Label>
                <Input
                  id="edit-date"
                  type="date"
                  value={editFormData.date}
                  onChange={(e) => setEditFormData(prev => ({...prev, date: e.target.value}))}
                />
              </div>
              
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
            <Button onClick={handleSaveEdit}>
              सेव करें
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}