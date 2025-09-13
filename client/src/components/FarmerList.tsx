import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Users, Search, Edit, Trash2, Plus, Phone } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

interface Farmer {
  id: string;
  name: string;
  mobile: string;
  totalServices: number;
  pendingAmount: number;
  paidAmount: number;
  status: string;
}

export default function FarmerList() {
  //todo: remove mock functionality
  const [farmers, setFarmers] = useState<Farmer[]>([
    {
      id: '1',
      name: 'राम कुमार',
      mobile: '9876543210',
      totalServices: 12,
      pendingAmount: 2500,
      paidAmount: 15000,
      status: 'सक्रिय'
    },
    {
      id: '2',
      name: 'श्याम सिंह',
      mobile: '8765432109',
      totalServices: 8,
      pendingAmount: 1200,
      paidAmount: 8000,
      status: 'सक्रिय'
    },
    {
      id: '3',
      name: 'गीता देवी',
      mobile: '7654321098',
      totalServices: 15,
      pendingAmount: 0,
      paidAmount: 22500,
      status: 'सक्रिय'
    },
    {
      id: '4',
      name: 'मोहन लाल',
      mobile: '6543210987',
      totalServices: 5,
      pendingAmount: 3200,
      paidAmount: 4000,
      status: 'सक्रिय'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [editingFarmer, setEditingFarmer] = useState<Farmer | null>(null);
  const [editFormData, setEditFormData] = useState({ name: '', mobile: '', status: '' });
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const filteredFarmers = farmers.filter(farmer => 
    farmer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    farmer.mobile.includes(searchTerm)
  );

  const handleEdit = (farmerId: string) => {
    const farmer = farmers.find(f => f.id === farmerId);
    if (farmer) {
      setEditingFarmer(farmer);
      setEditFormData({
        name: farmer.name,
        mobile: farmer.mobile,
        status: farmer.status
      });
      setIsEditDialogOpen(true);
    }
  };

  const handleSaveEdit = () => {
    if (editingFarmer) {
      setFarmers(prev => prev.map(farmer => 
        farmer.id === editingFarmer.id 
          ? { ...farmer, ...editFormData }
          : farmer
      ));
      setIsEditDialogOpen(false);
      setEditingFarmer(null);
      console.log('Farmer updated:', editingFarmer.id, editFormData);
    }
  };

  const handleDelete = (farmerId: string) => {
    setFarmers(prev => prev.filter(farmer => farmer.id !== farmerId));
    console.log('Farmer deleted:', farmerId);
  };

  const handleCall = (mobile: string) => {
    console.log('Calling:', mobile);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">किसान सूची</h1>
          <p className="text-muted-foreground">सभी रजिस्टर्ड किसानों की जानकारी</p>
        </div>
        <Button asChild data-testid="button-add-farmer">
          <Link href="/admin/add-farmer">
            <Plus className="w-4 h-4 mr-2" />
            नया किसान जोड़ें
          </Link>
        </Button>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="किसान का नाम या मोबाइल नंबर खोजें..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="input-search-farmer"
              />
            </div>
            <Badge variant="outline" className="text-sm">
              {filteredFarmers.length} किसान
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Farmers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredFarmers.map((farmer) => (
          <Card key={farmer.id} className="hover-elevate">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg" data-testid={`text-farmer-name-${farmer.id}`}>{farmer.name}</CardTitle>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <Phone className="w-3 h-3" />
                      {farmer.mobile}
                    </p>
                  </div>
                </div>
                <Badge 
                  variant={farmer.status === 'सक्रिय' ? 'default' : 'secondary'}
                  data-testid={`badge-status-${farmer.id}`}
                >
                  {farmer.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-muted-foreground">कुल सेवाएं</p>
                    <p className="font-semibold" data-testid={`text-services-${farmer.id}`}>{farmer.totalServices}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">बकाया राशि</p>
                    <p className="font-semibold text-destructive" data-testid={`text-pending-${farmer.id}`}>₹{farmer.pendingAmount.toLocaleString('hi-IN')}</p>
                  </div>
                </div>
                
                <div className="text-sm">
                  <p className="text-muted-foreground">चुकाई गई राशि</p>
                  <p className="font-semibold text-green-600" data-testid={`text-paid-${farmer.id}`}>₹{farmer.paidAmount.toLocaleString('hi-IN')}</p>
                </div>
                
                <div className="flex gap-2 pt-2">
                  <Button 
                    variant="default" 
                    size="sm" 
                    className="flex-1" 
                    asChild
                    data-testid={`button-view-${farmer.id}`}
                  >
                    <Link href={`/admin/farmer/${farmer.id}`}>
                      <Users className="w-3 h-3 mr-1" />
                      देखें
                    </Link>
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleCall(farmer.mobile)}
                    data-testid={`button-call-${farmer.id}`}
                  >
                    <Phone className="w-3 h-3" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleEdit(farmer.id)}
                    data-testid={`button-edit-${farmer.id}`}
                  >
                    <Edit className="w-3 h-3" />
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        data-testid={`button-delete-${farmer.id}`}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>किसान को डिलीट करें?</AlertDialogTitle>
                        <AlertDialogDescription>
                          क्या आप वाकई <strong>{farmer.name}</strong> को डिलीट करना चाहते हैं? 
                          यह एक्शन को वापस नहीं किया जा सकता।
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>रद्द करें</AlertDialogCancel>
                        <AlertDialogAction 
                          onClick={() => handleDelete(farmer.id)}
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                          हां, डिलीट करें
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {filteredFarmers.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Users className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">कोई किसान नहीं मिला</h3>
            <p className="text-muted-foreground mb-4">खोज की शर्तों को बदलने का प्रयास करें</p>
          </CardContent>
        </Card>
      )}

      {/* Edit Farmer Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>किसान की जानकारी संपादित करें</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">नाम</Label>
              <Input
                id="edit-name"
                value={editFormData.name}
                onChange={(e) => setEditFormData(prev => ({...prev, name: e.target.value}))}
                placeholder="किसान का नाम"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="edit-mobile">मोबाइल नंबर</Label>
              <Input
                id="edit-mobile"
                value={editFormData.mobile}
                onChange={(e) => setEditFormData(prev => ({...prev, mobile: e.target.value}))}
                placeholder="9876543210"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="edit-status">स्थिति</Label>
              <select
                id="edit-status"
                value={editFormData.status}
                onChange={(e) => setEditFormData(prev => ({...prev, status: e.target.value}))}
                className="w-full px-3 py-2 border border-input bg-background rounded-md"
              >
                <option value="सक्रिय">सक्रिय</option>
                <option value="निष्क्रिय">निष्क्रिय</option>
              </select>
            </div>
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