import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Info,
} from "lucide-react";
import { Link } from "react-router";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Alert,
  AlertDescription,
} from "../components/ui/alert";
import sagMillImage from "../../assets/32219f7f656f576ccd950e5f4a055779530640a4.png";
import sagMillResultImage from "../../assets/a0775b4b411924762143fdd52659dea13f766fd9.png";
import logoImage from "../../assets/aef85ff4ad46a975a6c9df202364d28d45a23c17.png";
import newSagMillImage from "../../assets/32219f7f656f576ccd950e5f4a055779530640a4.png";
import newSagMillResultImage from "../../assets/0f9f38c59801f3ae74cbe2797e0e22109ca09da0.png";

type CalculationResults = {
  centralAngle: number;
  areaOfCircle: number;
  areaOfSector: number;
  lengthOfSector: number;
  percentageBallCharge: number;
};

export default function BallChargeCalculator() {
  const [stage, setStage] = useState<1 | 2>(1);
  const [cordLength1, setCordLength1] = useState("");
  const [cordLength2, setCordLength2] = useState("");
  const [cordLength3, setCordLength3] = useState("");
  const [results, setResults] =
    useState<CalculationResults | null>(null);
  const [showGuide, setShowGuide] = useState(false);

  const calculateResults = (): CalculationResults => {
    // Convert inputs to numbers
    const c1 = parseFloat(cordLength1);
    const c2 = parseFloat(cordLength2);
    const c3 = parseFloat(cordLength3);

    // Mock calculation - In a real application, these would be actual formulas
    // based on the specific engineering requirements for SAG mill ball charge
    const radius = (c1 + c2 + c3) / 3; // Simplified assumption
    const centralAngle =
      2 * Math.asin(c1 / (2 * radius)) * (180 / Math.PI);
    const areaOfCircle = Math.PI * radius * radius;
    const areaOfSector = (centralAngle / 360) * areaOfCircle;
    const lengthOfSector =
      (centralAngle / 360) * 2 * Math.PI * radius;
    const percentageBallCharge =
      ((c1 * c2) / (radius * radius)) * 25; // Simplified formula

    return {
      centralAngle: parseFloat(centralAngle.toFixed(2)),
      areaOfCircle: parseFloat(areaOfCircle.toFixed(2)),
      areaOfSector: parseFloat(areaOfSector.toFixed(2)),
      lengthOfSector: parseFloat(lengthOfSector.toFixed(2)),
      percentageBallCharge: parseFloat(
        percentageBallCharge.toFixed(2),
      ),
    };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const calculatedResults = calculateResults();
    setResults(calculatedResults);
    setStage(2);
  };

  const handleReset = () => {
    setStage(1);
    setCordLength1("");
    setCordLength2("");
    setCordLength3("");
    setResults(null);
    setShowGuide(false);
  };

  const handleBack = () => {
    if (stage === 2) {
      setStage(1);
    }
  };

  const isFormValid = cordLength1 && cordLength2 && cordLength3;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white shadow-sm">
        <div className="mx-auto px-10 sm:px-16 py-4 sm:py-5">
          {/* Mobile Layout */}
          <div className="lg:hidden">
            <div className="flex items-center justify-between mb-3">
              {stage === 1 ? (
                <Link to="/">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-gray-600 hover:text-gray-900 hover:bg-gray-100 -ml-2"
                  >
                    <ArrowLeft className="size-4 mr-1" />
                    <span className="text-sm">Back</span>
                  </Button>
                </Link>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-600 hover:text-gray-900 hover:bg-gray-100 -ml-2"
                  onClick={handleBack}
                >
                  <ArrowLeft className="size-4 mr-1" />
                  <span className="text-sm">Back</span>
                </Button>
              )}
              <img
                src={logoImage}
                alt="Logo"
                className="w-16"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-base font-semibold text-gray-900">
                  Percentage Ball Charge Calculator
                </h1>
                <p className="text-xs text-gray-500">
                  SAG Mill Analysis
                </p>
              </div>
              <div className="flex items-center gap-1.5 ml-2">
                {[1, 2].map((s) => (
                  <div
                    key={s}
                    className="flex items-center gap-1.5"
                  >
                    <div
                      className={`flex items-center justify-center size-7 rounded-full border-2 transition-all ${
                        s === stage
                          ? "border-blue-600 bg-blue-50 text-blue-600"
                          : s < stage
                            ? "border-green-600 bg-green-50 text-green-600"
                            : "border-gray-300 bg-white text-gray-400"
                      }`}
                    >
                      {s < stage ? (
                        <CheckCircle2 className="size-3.5" />
                      ) : (
                        <span className="text-xs font-medium">
                          {s}
                        </span>
                      )}
                    </div>
                    {s < 2 && (
                      <div
                        className={`h-px w-4 ${s < stage ? "bg-green-600" : "bg-gray-300"}`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Desktop Layout */}
          <div className="hidden lg:flex items-center justify-between">
            <div className="flex items-center gap-4">
              {stage === 1 ? (
                <Link to="/">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                  >
                    <ArrowLeft className="size-4 mr-2" />
                    Back
                  </Button>
                </Link>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                  onClick={handleBack}
                >
                  <ArrowLeft className="size-4 mr-2" />
                  Back
                </Button>
              )}
              <div className="h-8 w-px bg-gray-200" />
              <div className="flex items-center gap-3">
                <img
                  src={logoImage}
                  alt="Logo"
                  className="w-24"
                />
                <div>
                  <h1 className="text-lg font-semibold text-gray-900">
                    Percentage Ball Charge Calculator
                  </h1>
                  <p className="text-sm text-gray-500">
                    SAG Mill Analysis
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {/* Stage Indicators */}
              <div className="flex items-center gap-2">
                {[1, 2].map((s) => (
                  <div
                    key={s}
                    className="flex items-center gap-2"
                  >
                    <div
                      className={`flex items-center justify-center size-8 rounded-full border-2 transition-all ${
                        s === stage
                          ? "border-blue-600 bg-blue-50 text-blue-600"
                          : s < stage
                            ? "border-green-600 bg-green-50 text-green-600"
                            : "border-gray-300 bg-white text-gray-400"
                      }`}
                    >
                      {s < stage ? (
                        <CheckCircle2 className="size-4" />
                      ) : (
                        <span className="text-sm font-medium">
                          {s}
                        </span>
                      )}
                    </div>
                    {s < 2 && (
                      <div
                        className={`h-px w-8 ${s < stage ? "bg-green-600" : "bg-gray-300"}`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto px-10 sm:px-16 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Visualization (takes 2 columns) */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-gray-200 bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="text-gray-900 flex items-center gap-2">
                  <Info className="size-5 text-blue-600" />
                  SAG Mill Visualization
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Cross-section view showing ball charge
                  measurement
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative rounded-lg overflow-hidden bg-white">
                  <img
                    src={
                      stage === 1
                        ? newSagMillImage
                        : newSagMillResultImage
                    }
                    alt="SAG Mill Cross Section"
                    className="w-[140%] sm:w-full h-auto object-contain"
                  />
                </div>
              </CardContent>
            </Card>

            {stage === 1 && (
              <Alert className="border-blue-200 bg-blue-50 text-blue-900">
                <Info className="size-4 text-blue-600" />
                <AlertDescription className="text-sm text-blue-800">
                  Enter the three chord length measurements from
                  your SAG mill. These measurements are taken at
                  different positions to calculate the ball
                  charge percentage accurately.
                </AlertDescription>
              </Alert>
            )}
          </div>

          {/* Right Column - Input/Results (takes 1 column) */}
          <div className="lg:col-span-1 space-y-6">
            {stage === 1 && (
              <Card className="border-gray-200 bg-white shadow-sm">
                <CardHeader>
                  <CardTitle className="text-gray-900">
                    Step 1: Chord Length Measurements
                  </CardTitle>
                  <CardDescription className="text-gray-600">
                    Enter the three chord length measurements
                    (in meters)
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label
                          htmlFor="cord1"
                          className="text-gray-700"
                        >
                          Chord Length 1
                        </Label>
                        <Input
                          id="cord1"
                          type="number"
                          step="0.01"
                          placeholder="0.00"
                          value={cordLength1}
                          onChange={(e) =>
                            setCordLength1(e.target.value)
                          }
                          className="bg-gray-50 border-gray-300 text-gray-900 placeholder:text-gray-400"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label
                          htmlFor="cord2"
                          className="text-gray-700"
                        >
                          Chord Length 2
                        </Label>
                        <Input
                          id="cord2"
                          type="number"
                          step="0.01"
                          placeholder="0.00"
                          value={cordLength2}
                          onChange={(e) =>
                            setCordLength2(e.target.value)
                          }
                          className="bg-gray-50 border-gray-300 text-gray-900 placeholder:text-gray-400"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label
                          htmlFor="cord3"
                          className="text-gray-700"
                        >
                          Chord Length 3
                        </Label>
                        <Input
                          id="cord3"
                          type="number"
                          step="0.01"
                          placeholder="0.00"
                          value={cordLength3}
                          onChange={(e) =>
                            setCordLength3(e.target.value)
                          }
                          className="bg-gray-50 border-gray-300 text-gray-900 placeholder:text-gray-400"
                          required
                        />
                      </div>
                    </div>

                    <div className="pt-4">
                      <Button
                        type="submit"
                        disabled={!isFormValid}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
                      >
                        Calculate Results
                        <ArrowRight className="size-4 ml-2" />
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}

            {stage === 2 && results && (
              <>
                <Card className="border-gray-200 bg-white shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-gray-900">
                      Step 2: Calculation Results
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      Complete analysis of your SAG mill ball
                      charge
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Primary Result */}
                    <div className="p-6 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="size-2 rounded-full bg-blue-600" />
                        <span className="text-xs text-gray-600 uppercase tracking-wide font-medium">
                          Primary Result
                        </span>
                      </div>
                      <div className="text-4xl font-bold text-gray-900 mb-1">
                        {results.percentageBallCharge}%
                      </div>
                      <div className="text-sm text-gray-600">
                        Percentage Ball Charge
                      </div>
                    </div>

                    {/* Secondary Results */}
                    <div className="space-y-3">
                      <div className="text-sm text-gray-600 uppercase tracking-wide font-medium mb-3">
                        Additional Calculations
                      </div>
                      <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-gray-200">
                        <span className="text-gray-600">
                          Central Angle
                        </span>
                        <span className="text-gray-900 font-medium">
                          {results.centralAngle}°
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-gray-200">
                        <span className="text-gray-600">
                          Area of Circle
                        </span>
                        <span className="text-gray-900 font-medium">
                          {results.areaOfCircle} m²
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-gray-200">
                        <span className="text-gray-600">
                          Area of Sector
                        </span>
                        <span className="text-gray-900 font-medium">
                          {results.areaOfSector} m²
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-gray-200">
                        <span className="text-gray-600">
                          Length of Sector
                        </span>
                        <span className="text-gray-900 font-medium">
                          {results.lengthOfSector} m
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="flex gap-3">
                  <Button
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
                    onClick={handleReset}
                  >
                    New Calculation
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}