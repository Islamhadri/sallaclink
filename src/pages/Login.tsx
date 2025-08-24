import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BarChart3, ArrowRight } from "lucide-react";
import { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // Simple validation and redirect
    if (email && password) {
      window.location.href = "/dashboard";
    }
  };

  const handleBackToHome = () => {
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-primary/10 flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">منصة التحكم الذكية</h1>
          </div>
          <p className="text-muted-foreground">سجل دخولك للوصول إلى لوحة التحكم</p>
        </div>

        <Card className="bg-card/50 backdrop-blur-sm border border-border/50">
          <CardHeader>
            <CardTitle className="text-center">تسجيل الدخول</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">البريد الإلكتروني</Label>
              <Input
                id="email"
                type="email"
                placeholder="أدخل بريدك الإلكتروني"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="text-right"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">كلمة المرور</Label>
              <Input
                id="password"
                type="password"
                placeholder="أدخل كلمة المرور"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="text-right"
              />
            </div>

            <div className="flex items-center justify-between">
              <a href="#" className="text-sm text-primary hover:underline">
                نسيت كلمة المرور؟
              </a>
            </div>

            <Button onClick={handleLogin} className="w-full" size="lg">
              تسجيل الدخول
              <ArrowRight className="w-4 h-4 mr-2" />
            </Button>

            <div className="text-center">
              <span className="text-sm text-muted-foreground">
                ليس لديك حساب؟{" "}
                <a href="#" className="text-primary hover:underline">
                  إنشاء حساب جديد
                </a>
              </span>
            </div>

            <Button onClick={handleBackToHome} variant="ghost" className="w-full">
              العودة للصفحة الرئيسية
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;