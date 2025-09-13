import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tractor, ArrowLeft, Camera, Upload } from "lucide-react";
import { useState } from "react";

interface AddServiceFormProps {
  onBack?: () => void;
  onSave?: (service: {
    farmerId: string;
    serviceName: string;
    hours: number;
    rate: number;
    photo?: File;
  }) => void;
}

export default function AddServiceForm({ onBack, onSave }: AddServiceFormProps) {
  const [farmerId, setFarmerId] = useState('');
  const [serviceName, setServiceName] = useState('');
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [photo, setPhoto] = useState<File | null>(null);

  //todo: remove mock functionality
  const farmers = [
    { id: '1', name: 'राम कुमार' },
    { id: '2', name: 'श्याम सिंह' },
    { id: '3', name: 'गीता देवी' },
    { id: '4', name: 'मोहन लाल' }
  ];

  const serviceTypes = [
    'खेत की जुताई',
    'बीज बुआई',
    'खाद का छिड़काव',
    'फसल की कटाई',
    'थ्रेसिंग',
    'जमीन की समतलीकरण'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const service = {
      farmerId,
      serviceName,
      hours: parseFloat(hours),
      rate: parseFloat(rate),
      photo: photo || undefined
    };
    console.log('Adding service:', service);
    onSave?.(service);
    // Reset form
    setFarmerId('');
    setServiceName('');
    setHours('');
    setRate('');
    setPhoto(null);
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhoto(file);
      console.log('Photo selected:', file.name);
    }
  };

  const total = hours && rate ? (parseFloat(hours) * parseFloat(rate)).toFixed(0) : '0';

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onBack}
          data-testid="button-back"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          वापस
        </Button>
        <div>
          <h1 className="text-3xl font-bold">नई सेवा जोड़ें</h1>
          <p className="text-muted-foreground">सेवा की जानकारी भरें</p>
        </div>
      </div>

      <Card className="max-w-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Tractor className="w-5 h-5" />
            सेवा विवरण
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="farmer-select">किसान चुनें *</Label>
              <Select value={farmerId} onValueChange={setFarmerId} required>
                <SelectTrigger data-testid="select-farmer">
                  <SelectValue placeholder="किसान का नाम चुनें" />
                </SelectTrigger>
                <SelectContent>
                  {farmers.map(farmer => (
                    <SelectItem key={farmer.id} value={farmer.id}>
                      {farmer.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="service-name">सेवा का नाम *</Label>
              <Select value={serviceName} onValueChange={setServiceName} required>
                <SelectTrigger data-testid="select-service">
                  <SelectValue placeholder="सेवा चुनें" />
                </SelectTrigger>
                <SelectContent>
                  {serviceTypes.map(service => (
                    <SelectItem key={service} value={service}>
                      {service}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="hours">घंटे *</Label>
                <Input
                  id="hours"
                  type="number"
                  step="0.5"
                  placeholder="2"
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                  required
                  data-testid="input-hours"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="rate">प्रति घंटा दर (₹) *</Label>
                <Input
                  id="rate"
                  type="number"
                  placeholder="500"
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
                  required
                  data-testid="input-rate"
                />
              </div>
            </div>
            
            {hours && rate && (
              <div className="bg-green-50 dark:bg-green-950 p-3 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="font-medium">कुल राशि:</span>
                  <span className="text-xl font-bold text-green-600" data-testid="text-total-amount">₹{total}</span>
                </div>
              </div>
            )}
            
            <div className="space-y-2">
              <Label htmlFor="photo">खेत की फोटो</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="photo"
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                  data-testid="input-photo"
                />
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={() => document.getElementById('photo')?.click()}
                  data-testid="button-upload-photo"
                >
                  <Camera className="w-4 h-4 mr-2" />
                  {photo ? photo.name : 'फोटो अपलोड करें'}
                </Button>
                {photo && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setPhoto(null)}
                    data-testid="button-remove-photo"
                  >
                    ✕
                  </Button>
                )}
              </div>
            </div>
            
            <div className="flex gap-2 pt-4">
              <Button 
                type="button" 
                variant="outline" 
                className="flex-1"
                onClick={onBack}
                data-testid="button-cancel"
              >
                रद्द करें
              </Button>
              <Button 
                type="submit" 
                className="flex-1 flex items-center gap-2"
                data-testid="button-save-service"
              >
                <Tractor className="w-4 h-4" />
                सेव करें
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}