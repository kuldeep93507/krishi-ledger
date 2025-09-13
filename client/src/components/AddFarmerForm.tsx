import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UserPlus, ArrowLeft } from "lucide-react";
import { useState } from "react";

interface AddFarmerFormProps {
  onBack?: () => void;
  onSave?: (farmer: { name: string; mobile: string; password: string }) => void;
}

export default function AddFarmerForm({ onBack, onSave }: AddFarmerFormProps) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const farmer = { name, mobile, password };
    console.log('Adding farmer:', farmer);
    onSave?.(farmer);
    // Reset form
    setName('');
    setMobile('');
    setPassword('');
  };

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
          <h1 className="text-3xl font-bold">नया किसान जोड़ें</h1>
          <p className="text-muted-foreground">नए किसान की जानकारी भरें</p>
        </div>
      </div>

      <Card className="max-w-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserPlus className="w-5 h-5" />
            किसान की जानकारी
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="farmer-name">किसान का नाम *</Label>
              <Input
                id="farmer-name"
                type="text"
                placeholder="राम कुमार"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                data-testid="input-farmer-name"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="farmer-mobile">मोबाइल नंबर *</Label>
              <Input
                id="farmer-mobile"
                type="tel"
                placeholder="9876543210"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                required
                data-testid="input-farmer-mobile"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="farmer-password">पासवर्ड *</Label>
              <Input
                id="farmer-password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                data-testid="input-farmer-password"
              />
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
                data-testid="button-save-farmer"
              >
                <UserPlus className="w-4 h-4" />
                सेव करें
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}