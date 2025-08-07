import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  CreditCard, 
  Bell, 
  BarChart3, 
  ShoppingCart, 
  Search,
  Shield,
  UserCheck,
  Database
} from "lucide-react";

const ServicesSection = () => {
  const adminFeatures = [
    {
      icon: Users,
      title: "Member Management",
      description: "Add, update, and delete gym members with comprehensive profile management",
      features: ["Member profiles", "Attendance tracking", "Status updates"]
    },
    {
      icon: CreditCard,
      title: "Billing System",
      description: "Create bills, assign fee packages, and manage all financial transactions",
      features: ["Custom packages", "Payment tracking", "Invoice generation"]
    },
    {
      icon: Bell,
      title: "Notifications",
      description: "Send fee notifications and important updates to members instantly",
      features: ["Fee reminders", "System alerts", "Custom messages"]
    },
    {
      icon: BarChart3,
      title: "Reports & Analytics",
      description: "Export detailed reports and analyze gym performance metrics",
      features: ["Revenue reports", "Member analytics", "Equipment usage"]
    },
    {
      icon: ShoppingCart,
      title: "Store Management",
      description: "Manage diet and supplement store with inventory tracking",
      features: ["Product catalog", "Inventory control", "Sales tracking"]
    }
  ];

  const memberFeatures = [
    {
      icon: CreditCard,
      title: "Bill Management",
      description: "View and download bill receipts with payment history",
      features: ["Receipt downloads", "Payment history", "Package details"]
    },
    {
      icon: Bell,
      title: "Notifications",
      description: "Receive important updates and fee notifications",
      features: ["Fee alerts", "Gym updates", "Personal messages"]
    },
    {
      icon: UserCheck,
      title: "Profile Access",
      description: "Manage personal information and membership details",
      features: ["Profile updates", "Membership status", "Personal goals"]
    }
  ];

  const userFeatures = [
    {
      icon: Search,
      title: "Gym Information",
      description: "Browse comprehensive gym details and facilities",
      features: ["Facility info", "Equipment details", "Operating hours"]
    },
    {
      icon: Database,
      title: "Records Search",
      description: "Search and view gym records and information",
      features: ["Member lookup", "Equipment status", "Class schedules"]
    },
    {
      icon: Shield,
      title: "Secure Access",
      description: "Protected user portal with secure authentication",
      features: ["Secure login", "Data protection", "Privacy controls"]
    }
  ];

  const ServiceCard = ({ service, delay }: { service: any; delay: number }) => (
    <Card className="gym-card hover:scale-105 transition-all duration-300 group" style={{ animationDelay: `${delay}ms` }}>
      <CardHeader>
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2 bg-primary/20 rounded-lg">
            <service.icon className="h-6 w-6 text-primary" />
          </div>
          <CardTitle className="text-xl">{service.title}</CardTitle>
        </div>
        <CardDescription className="text-base">{service.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2 mb-6">
          {service.features.map((feature: string, index: number) => (
            <li key={index} className="flex items-center text-sm text-muted-foreground">
              <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
              {feature}
            </li>
          ))}
        </ul>
        <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
          Learn More
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <section id="services" className="py-20 bg-background/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-gym-slide-up">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Comprehensive
            <span className="gym-text-gradient"> Management System</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Powerful features designed for admins, members, and users to streamline 
            gym operations and enhance the fitness experience.
          </p>
        </div>

        {/* Admin Dashboard Features */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center mb-12">
            <Shield className="inline h-8 w-8 text-primary mr-3" />
            Admin Dashboard
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {adminFeatures.map((service, index) => (
              <ServiceCard key={index} service={service} delay={index * 100} />
            ))}
          </div>
        </div>

        {/* Member Portal Features */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center mb-12">
            <Users className="inline h-8 w-8 text-primary mr-3" />
            Member Portal
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {memberFeatures.map((service, index) => (
              <ServiceCard key={index} service={service} delay={index * 100} />
            ))}
          </div>
        </div>

        {/* User Access Features */}
        <div>
          <h3 className="text-3xl font-bold text-center mb-12">
            <UserCheck className="inline h-8 w-8 text-primary mr-3" />
            User Access
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {userFeatures.map((service, index) => (
              <ServiceCard key={index} service={service} delay={index * 100} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;