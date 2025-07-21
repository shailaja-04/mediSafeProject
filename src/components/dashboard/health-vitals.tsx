import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowUp, ArrowDown, Minus } from "lucide-react";
import type { HealthVital } from "@/lib/types";
import { cn } from "@/lib/utils";

const trendIcons = {
  up: <ArrowUp className="h-4 w-4 text-destructive" />,
  down: <ArrowDown className="h-4 w-4 text-green-500" />,
  stable: <Minus className="h-4 w-4 text-muted-foreground" />,
};

export function HealthVitals({ vitals }: { vitals: HealthVital[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Health Vitals</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {vitals.map((vital) => (
            <Card key={vital.label} className="text-center">
              <CardHeader className="p-4">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {vital.label}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <div className="flex items-baseline justify-center gap-1">
                  <p className="text-2xl font-bold">{vital.value}</p>
                  <span className="text-xs text-muted-foreground">{vital.unit}</span>
                </div>
                <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground mt-1">
                  {trendIcons[vital.trend]}
                  <span>{vital.trend.charAt(0).toUpperCase() + vital.trend.slice(1)}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
