import { useEffect } from "react";
import { useLocation } from "wouter";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { isLoggedIn, setIsLoggedIn } from "@/lib/auth";
import DashboardStats from "@/components/admin/dashboard-stats";
import BlogManagement from "@/components/admin/blog-management";
import ContactManagement from "@/components/admin/contact-management";
import logoblack from '@/images/logoblack.png';

export default function AdminDashboard() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoggedIn()) {
      setLocation("/admin");
    }
  }, [setLocation]);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLocation("/admin");
  };

  if (!isLoggedIn()) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-nox-blue">Nox Raven Admin</h1>
            <Button
              variant="outline"
              onClick={handleLogout}
              className="text-red-600 border-red-600 hover:bg-red-50"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="blog">Blog Management</TabsTrigger>
            <TabsTrigger value="contacts">Contact Forms</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <DashboardStats />
          </TabsContent>

          <TabsContent value="blog">
            <BlogManagement />
          </TabsContent>

          <TabsContent value="contacts">
            <ContactManagement />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
