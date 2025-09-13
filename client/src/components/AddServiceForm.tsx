import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Tractor, ArrowLeft, Camera, MapPin, FileText } from "lucide-react";
import { useState } from "react";

interface AddServiceFormProps {
  onBack?: () => void;
  onSave?: (service: {
    farmerName: string;
    mobile?: string;
    serviceName: string;
    customService?: string;
    fieldArea: string;
    fieldUnit: string;
    hours: number;
    rate: number;
    workDescription: string;
    location: string;
    photo?: File;
  }) => void;
}

export default function AddServiceForm({ onBack, onSave }: AddServiceFormProps) {
  const [farmerName, setFarmerName] = useState('');
  const [mobile, setMobile] = useState('');
  const [serviceName, setServiceName] = useState('');
  const [customService, setCustomService] = useState('');
  const [fieldArea, setFieldArea] = useState('');
  const [fieldUnit, setFieldUnit] = useState('किला');
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [workDescription, setWorkDescription] = useState('');
  const [location, setLocation] = useState('');
  const [photo, setPhoto] = useState<File | null>(null);
  const [isCustomService, setIsCustomService] = useState(false);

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
    'जमीन की समतलीकरण',
    'मिट्टी पलटना',
    'बीज की रोपाई',
    'खरपतवार निकालना',
    'अन्य (मैन्युअल टाइप करें)'
  ];

  const fieldUnits = ['किला', 'कनाल', 'एकड़', 'बीघा', 'हेक्टेयर'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const service = {
      farmerName,
      mobile: mobile || undefined,
      serviceName: isCustomService ? customService : serviceName,
      customService: isCustomService ? customService : undefined,
      fieldArea,
      fieldUnit,
      hours: parseFloat(hours),
      rate: parseFloat(rate),
      workDescription,
      location,
      photo: photo || undefined
    };
    console.log('Adding service:', service);
    onSave?.(service);
    // Reset form
    setFarmerName('');
    setMobile('');
    setServiceName('');
    setCustomService('');
    setFieldArea('');
    setFieldUnit('किला');
    setHours('');
    setRate('');
    setWorkDescription('');
    setLocation('');
    setPhoto(null);
    setIsCustomService(false);
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhoto(file);
      console.log('Photo selected:', file.name);
    }
  };

  const handleServiceChange = (value: string) => {
    if (value === 'अन्य (मैन्युअल टाइप करें)') {
      setIsCustomService(true);
      setServiceName('');
    } else {
      setIsCustomService(false);
      setServiceName(value);
      setCustomService('');
    }
  };

  const handleFarmerSelect = (farmerId: string) => {
    const farmer = farmers.find(f => f.id === farmerId);
    if (farmer) {
      setFarmerName(farmer.name);
      // You could set mobile number here if available in farmer data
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
          <p className="text-muted-foreground">सेवा की संपूर्ण जानकारी भरें</p>
        </div>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Tractor className="w-5 h-5" />
            सेवा विवरण फॉर्म
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Farmer Information Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2 text-primary">
                <MapPin className="w-4 h-4" />
                किसान की जानकारी
              </h3>
              
              <div className="space-y-2">
                <Label htmlFor="farmer-name">किसान का नाम *</Label>
                <div className="flex gap-2">
                  <Input
                    id="farmer-name"
                    placeholder="किसान का नाम टाइप करें या नीचे से चुनें"
                    value={farmerName}
                    onChange={(e) => setFarmerName(e.target.value)}
                    required
                    className="flex-1"
                    data-testid="input-farmer-name"
                  />
                  <Select value="" onValueChange={handleFarmerSelect}>
                    <SelectTrigger className="w-[120px]" data-testid="select-farmer">
                      <SelectValue placeholder="चुनें" />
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
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="mobile">मोबाइल नंबर</Label>
                <Input
                  id="mobile"
                  type="tel"
                  placeholder="9876543210"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  data-testid="input-mobile"
                />
              </div>
            </div>
            
            {/* Service Information Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2 text-primary">
                <Tractor className="w-4 h-4" />
                सेवा की जानकारी
              </h3>
              
              <div className="space-y-2">
                <Label htmlFor="service-name">सेवा का नाम *</Label>
                <Select value={isCustomService ? 'अन्य (मैन्युअल टाइप करें)' : serviceName} onValueChange={handleServiceChange} required>
                  <SelectTrigger data-testid="select-service">
                    <SelectValue placeholder="सेवा चुनें या मैन्युअल टाइप करें" />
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
              
              {isCustomService && (
                <div className="space-y-2">
                  <Label htmlFor="custom-service">सेवा का नाम टाइप करें *</Label>
                  <Input
                    id="custom-service"
                    placeholder="जैसे: पानी की नालियां बनाना, खेत में मेड़ बनाना"
                    value={customService}
                    onChange={(e) => setCustomService(e.target.value)}
                    required
                    data-testid="input-custom-service"
                  />
                </div>
              )}
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="field-area">खेत का क्षेत्रफल *</Label>
                  <Input
                    id="field-area"
                    type="number"
                    step="0.1"
                    placeholder="2.5"
                    value={fieldArea}
                    onChange={(e) => setFieldArea(e.target.value)}
                    required
                    data-testid="input-field-area"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="field-unit">इकाई *</Label>
                  <Select value={fieldUnit} onValueChange={setFieldUnit} required>
                    <SelectTrigger data-testid="select-field-unit">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {fieldUnits.map(unit => (
                        <SelectItem key={unit} value={unit}>
                          {unit}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="location">स्थान/खेत का नाम *</Label>
                <Input
                  id="location"
                  placeholder="जैसे: खेत नं. 1, पूर्वी खेत, बाग के पास वाला खेत"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  required
                  data-testid="input-location"
                />
              </div>
            </div>
            
            {/* Work Details Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2 text-primary">
                <FileText className="w-4 h-4" />
                काम का विवरण
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="hours">घंटे *</Label>
                  <Input
                    id="hours"
                    type="number"
                    step="0.5"
                    placeholder="2.5"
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
              
              <div className="space-y-2">
                <Label htmlFor="work-description">काम का विस्तृत विवरण *</Label>
                <Textarea
                  id="work-description"
                  placeholder="क्या काम किया गया? जैसे: 2.5 किला खेत में गहरी जुताई की, पुराने डंठल साफ किए, मिट्टी को बारीक बनाया।"
                  value={workDescription}
                  onChange={(e) => setWorkDescription(e.target.value)}
                  rows={3}
                  required
                  data-testid="textarea-work-description"
                />
              </div>
            </div>
            
            {hours && rate && (
              <div className="bg-green-50 dark:bg-green-950 p-4 rounded-lg border border-green-200 dark:border-green-800">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{fieldArea} {fieldUnit} × {hours} घंटे × ₹{rate}/घंटा</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-lg">कुल राशि:</span>
                    <span className="text-2xl font-bold text-green-600" data-testid="text-total-amount">₹{total}</span>
                  </div>
                </div>
              </div>
            )}
            
            {/* Photo Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2 text-primary">
                <Camera className="w-4 h-4" />
                फोटो डॉक्यूमेंटेशन
              </h3>
              
              <div className="space-y-2">
                <Label htmlFor="photo">काम की फोटो (वैकल्पिक)</Label>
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
                    {photo ? photo.name : 'काम की फोटो अपलोड करें'}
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
                <p className="text-xs text-muted-foreground">
                  काम शुरू करने से पहले और बाद की फोटो अपलोड करें
                </p>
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