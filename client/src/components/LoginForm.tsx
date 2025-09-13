import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tractor, User, Smartphone, Lock } from "lucide-react";
import { useState } from "react";

interface LoginFormProps {
  onAdminLogin?: () => void;
  onFarmerLogin?: () => void;
}

export default function LoginForm({ onAdminLogin, onFarmerLogin }: LoginFormProps) {
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [farmerMobile, setFarmerMobile] = useState('');
  const [farmerPassword, setFarmerPassword] = useState('');

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Admin login:', { email: adminEmail, password: adminPassword });
    onAdminLogin?.();
  };

  const handleFarmerLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Farmer login:', { mobile: farmerMobile, password: farmerPassword });
    onFarmerLogin?.();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Tractor className="w-10 h-10 text-primary" />
            <div>
              <h1 className="text-2xl font-bold">Pensiya Farm</h1>
              <p className="text-sm text-muted-foreground">कृषि सेवा प्रबंधन</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="admin" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="admin" className="flex items-center gap-2">
                <User className="w-4 h-4" />
                एडमिन
              </TabsTrigger>
              <TabsTrigger value="farmer" className="flex items-center gap-2">
                <Tractor className="w-4 h-4" />
                किसान
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="admin" className="space-y-4">
              <form onSubmit={handleAdminLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="admin-email">ईमेल</Label>
                  <Input
                    id="admin-email"
                    type="email"
                    placeholder="admin@pensiyafarm.com"
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    required
                    data-testid="input-admin-email"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admin-password">पासवर्ड</Label>
                  <Input
                    id="admin-password"
                    type="password"
                    placeholder="••••••••"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    required
                    data-testid="input-admin-password"
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full flex items-center gap-2"
                  data-testid="button-admin-login"
                >
                  <Lock className="w-4 h-4" />
                  एडमिन लॉगिन करें
                </Button>
              </form>
            </TabsContent>
            
            <TabsContent value="farmer" className="space-y-4">
              <form onSubmit={handleFarmerLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="farmer-mobile">मोबाइल नंबर</Label>
                  <Input
                    id="farmer-mobile"
                    type="tel"
                    placeholder="9876543210"
                    value={farmerMobile}
                    onChange={(e) => setFarmerMobile(e.target.value)}
                    required
                    data-testid="input-farmer-mobile"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="farmer-password">पासवर्ड</Label>
                  <Input
                    id="farmer-password"
                    type="password"
                    placeholder="••••••••"
                    value={farmerPassword}
                    onChange={(e) => setFarmerPassword(e.target.value)}
                    required
                    data-testid="input-farmer-password"
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full flex items-center gap-2"
                  data-testid="button-farmer-login"
                >
                  <Smartphone className="w-4 h-4" />
                  किसान लॉगिन करें
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}