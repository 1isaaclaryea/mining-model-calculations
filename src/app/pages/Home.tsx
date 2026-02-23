import { Calculator, ChevronRight } from "lucide-react";
import { Link } from "react-router";
import { Card, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import logoImage from "../../assets/aef85ff4ad46a975a6c9df202364d28d45a23c17.png";

export default function Home() {
  const calculations = [
    {
      id: "ball-charge",
      title: "Percentage Ball Charge",
      description: "Calculate the percentage ball charge of SAG (Semi-Autogenous Grinding) mills",
      icon: Calculator,
      path: "/ball-charge-calculator",
      available: true,
    },
    {
      id: "throughput",
      title: "Mill Throughput Analysis",
      description: "Analyze and optimize mill throughput performance",
      icon: Calculator,
      path: "#",
      available: false,
    },
    {
      id: "power-draw",
      title: "Power Draw Calculation",
      description: "Calculate power consumption and efficiency metrics",
      icon: Calculator,
      path: "#",
      available: false,
    },
    {
      id: "liner-wear",
      title: "Liner Wear Analysis",
      description: "Monitor and predict liner wear patterns",
      icon: Calculator,
      path: "#",
      available: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white shadow-sm">
        <div className="mx-auto px-10 sm:px-16 py-5">
          <div className="flex items-center gap-3">
              <img src={logoImage} alt="Logo" className="w-21" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Mining Calculations Suite</h1>
              <p className="text-sm text-gray-600">Professional Grade Engineering Tools</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto px-10 sm:px-16 py-10">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Available Calculations</h2>
          <p className="text-gray-600">Select a calculation tool to get started</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {calculations.map((calc) => (
            <Link
              key={calc.id}
              to={calc.available ? calc.path : "#"}
              className={`group ${!calc.available ? "pointer-events-none" : ""}`}
            >
              <Card className={`h-full transition-all duration-200 border-gray-200 bg-white shadow-sm ${
                calc.available
                  ? "hover:shadow-md hover:border-blue-300 cursor-pointer"
                  : "opacity-50"
              }`}>
                <CardHeader className="pb-16">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`flex items-center justify-center size-12 rounded-lg ${
                      calc.available
                        ? "bg-blue-50 border border-blue-200"
                        : "bg-gray-100 border border-gray-200"
                    }`}>
                      <calc.icon className={`size-6 ${calc.available ? "text-blue-600" : "text-gray-400"}`} />
                    </div>
                    {calc.available && (
                      <ChevronRight className="size-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                    )}
                  </div>
                  <CardTitle className="text-gray-900">{calc.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {calc.description}
                  </CardDescription>
                  {!calc.available && (
                    <div className="mt-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600 border border-gray-200">
                        Coming Soon
                      </span>
                    </div>
                  )}
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}