"use client";

import * as React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart";
import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Line,
  LineChart,
} from "recharts";
import { HeartPulse, Droplet, Wind, Gauge, Wifi, Activity, Brain, Waves } from "lucide-react";
import type { Patient } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../ui/collapsible";
import { Button } from "../ui/button";
import { ChevronDown } from "lucide-react";

const chartConfigBase = {
  value: {
    label: "Value",
  },
};

const heartRateConfig = {
  ...chartConfigBase,
  heartRate: { label: "Heart Rate", color: "hsl(var(--chart-1))" },
} satisfies ChartConfig;

const bloodPressureConfig = {
  ...chartConfigBase,
  systolic: { label: "Systolic", color: "hsl(var(--chart-1))" },
  diastolic: { label: "Diastolic", color: "hsl(var(--chart-2))" },
} satisfies ChartConfig;

const bloodGlucoseConfig = {
  ...chartConfigBase,
  bloodGlucose: { label: "Glucose", color: "hsl(var(--chart-3))" },
} satisfies ChartConfig;

const oxygenSaturationConfig = {
  ...chartConfigBase,
  oxygenSaturation: { label: "SpO2", color: "hsl(var(--chart-4))" },
} satisfies ChartConfig;

const ecgConfig = {
  ...chartConfigBase,
  ecg: { label: "ECG", color: "hsl(var(--chart-5))" },
} satisfies ChartConfig;

const eegConfig = {
  ...chartConfigBase,
  eeg: { label: "EEG", color: "hsl(var(--chart-1))" },
} satisfies ChartConfig;

const ppgConfig = {
  ...chartConfigBase,
  ppg: { label: "PPG", color: "hsl(var(--chart-2))" },
} satisfies ChartConfig;

export function HealthVitals({ vitalsHistory }: { vitalsHistory?: Patient["vitalsHistory"] }) {
  const [isOpen, setIsOpen] = React.useState(false);

  if (!vitalsHistory) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Health Vitals</CardTitle>
        </CardHeader>
        <CardContent>
          <p>No historical vitals data available.</p>
        </CardContent>
      </Card>
    );
  }

  const latestVitals = {
    heartRate: vitalsHistory.heartRate[vitalsHistory.heartRate.length - 1],
    bloodPressure: {
      systolic: vitalsHistory.bloodPressureSystolic[vitalsHistory.bloodPressureSystolic.length - 1],
      diastolic: vitalsHistory.bloodPressureDiastolic[vitalsHistory.bloodPressureDiastolic.length - 1],
    },
    bloodGlucose: vitalsHistory.bloodGlucose[vitalsHistory.bloodGlucose.length - 1],
    oxygenSaturation: vitalsHistory.oxygenSaturation[vitalsHistory.oxygenSaturation.length - 1],
  };

  const combinedBloodPressureData = vitalsHistory.bloodPressureSystolic.map(
    (systolicPoint, index) => ({
      time: systolicPoint.time,
      systolic: systolicPoint.value,
      diastolic: vitalsHistory.bloodPressureDiastolic[index].value,
    })
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Health Vitals</CardTitle>
        <CardDescription className="flex items-center gap-2">
          <Wifi className="h-4 w-4 animate-pulse text-primary" />
          Live data from patient's wearable sensors.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <VitalChart
            title="Heart Rate"
            Icon={HeartPulse}
            latestValue={`${latestVitals.heartRate.value}`}
            unit="bpm"
            data={vitalsHistory.heartRate}
            dataKey="heartRate"
            chartConfig={heartRateConfig}
          />
          <VitalChart
            title="Blood Pressure"
            Icon={Gauge}
            latestValue={`${latestVitals.bloodPressure.systolic.value}/${latestVitals.bloodPressure.diastolic.value}`}
            unit="mmHg"
            data={combinedBloodPressureData}
            dataKey="systolic"
            secondaryDataKey="diastolic"
            chartConfig={bloodPressureConfig}
          />
          <VitalChart
            title="Blood Glucose"
            Icon={Droplet}
            latestValue={`${latestVitals.bloodGlucose.value}`}
            unit="mg/dL"
            data={vitalsHistory.bloodGlucose}
            dataKey="bloodGlucose"
            chartConfig={bloodGlucoseConfig}
          />
          <VitalChart
            title="Oxygen Saturation"
            Icon={Wind}
            latestValue={`${latestVitals.oxygenSaturation.value}`}
            unit="%"
            data={vitalsHistory.oxygenSaturation}
            dataKey="oxygenSaturation"
            chartConfig={oxygenSaturationConfig}
          />
        </div>
        <Collapsible open={isOpen} onOpenChange={setIsOpen} className="mt-6">
          <CollapsibleTrigger asChild>
             <Button variant="outline" size="sm" className="w-full">
                <span className="mr-2">Show Advanced Biosignals</span>
                <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")} />
             </Button>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="grid grid-cols-1 gap-6 mt-6">
               <WaveformChart
                title="ECG (Electrocardiogram)"
                Icon={Activity}
                unit="mV"
                data={vitalsHistory.ecg}
                dataKey="ecg"
                chartConfig={ecgConfig}
              />
               <WaveformChart
                title="EEG (Electroencephalogram)"
                Icon={Brain}
                unit="µV"
                data={vitalsHistory.eeg}
                dataKey="eeg"
                chartConfig={eegConfig}
              />
               <WaveformChart
                title="PPG (Photoplethysmogram)"
                Icon={Waves}
                unit="AU"
                data={vitalsHistory.ppg}
                dataKey="ppg"
                chartConfig={ppgConfig}
              />
            </div>
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
    </Card>
  );
}

function VitalChart({
  title,
  Icon,
  latestValue,
  unit,
  data,
  dataKey,
  secondaryDataKey,
  chartConfig,
}: {
  title: string;
  Icon: React.ElementType;
  latestValue: string;
  unit: string;
  data: any[];
  dataKey: string;
  secondaryDataKey?: string;
  chartConfig: ChartConfig;
}) {
  
  const renamedData = data.map(item => ({
    ...item,
    [dataKey]: item.value, // for single line charts
  }));

  return (
    <Card className="flex flex-col">
      <CardHeader className="flex-row items-center gap-4 space-y-0 pb-2">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <CardDescription>{title}</CardDescription>
          <CardTitle className="flex items-baseline gap-1 text-2xl">
            {latestValue}
            <span className="text-sm font-normal text-muted-foreground">{unit}</span>
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <ChartContainer config={chartConfig} className="h-[120px] w-full">
          {secondaryDataKey ? (
            <LineChart
              accessibilityLayer
              data={data}
              margin={{ top: 5, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis 
                dataKey="time" 
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                domain={["dataMin - 10", "dataMax + 10"]}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="line" />}
              />
              <Line
                dataKey={dataKey}
                type="monotone"
                stroke={`var(--color-${dataKey})`}
                strokeWidth={2}
                dot={false}
              />
              <Line
                dataKey={secondaryDataKey}
                type="monotone"
                stroke={`var(--color-${secondaryDataKey})`}
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          ) : (
            <AreaChart
              accessibilityLayer
              data={renamedData}
              margin={{ top: 5, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
               <XAxis 
                dataKey="time" 
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <YAxis 
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                domain={["dataMin - 10", "dataMax + 10"]}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="line" />}
              />
              <Area
                dataKey={dataKey}
                type="monotone"
                fill={`var(--color-${dataKey})`}
                fillOpacity={0.4}
                stroke={`var(--color-${dataKey})`}
                stackId="a"
              />
            </AreaChart>
          )}
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

function WaveformChart({
  title,
  Icon,
  unit,
  data,
  dataKey,
  chartConfig,
}: {
  title: string;
  Icon: React.ElementType;
  unit: string;
  data: any[];
  dataKey: string;
  chartConfig: ChartConfig;
}) {
  const renamedData = data.map(item => ({
    ...item,
    [dataKey]: item.value,
  }));

  return (
    <Card className="flex flex-col">
      <CardHeader className="flex-row items-center gap-4 space-y-0 pb-2">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <CardDescription>{title}</CardDescription>
          <CardTitle className="flex items-baseline gap-1 text-2xl">
            Live
            <span className="text-sm font-normal text-muted-foreground">{unit}</span>
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <ChartContainer config={chartConfig} className="h-[120px] w-full">
          <LineChart
            accessibilityLayer
            data={renamedData}
            margin={{ top: 5, right: 5, left: 5, bottom: 0 }}
          >
            <CartesianGrid vertical={false} horizontal={false} />
            <XAxis
              dataKey="time"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={() => ""} // Hide time labels for a continuous wave look
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              domain={["dataMin - 1", "dataMax + 1"]}
              tickFormatter={() => ""}
            />
            <Tooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    hideLabel
                    formatter={(value, name) => (
                      <div className="flex min-w-[120px] items-center gap-2">
                        <div
                          className="flex h-2.5 w-2.5 shrink-0 items-center justify-center rounded-full border-2"
                          style={{
                            borderColor: `var(--color-${dataKey})`,
                          }}
                        >
                          <div
                            className="h-1 w-1 rounded-full"
                             style={{
                              backgroundColor: `var(--color-${dataKey})`,
                            }}
                          />
                        </div>
                        <p className="text-muted-foreground">{chartConfig[dataKey]?.label}</p>
                        <p className="ml-auto font-mono font-medium tabular-nums text-foreground">
                          {value.toLocaleString()}
                        </p>
                         <p className="text-sm font-normal text-muted-foreground">{unit}</p>
                      </div>
                    )}
                  />
                }
              />
            <Line
              dataKey={dataKey}
              type="monotone"
              stroke={`var(--color-${dataKey})`}
              strokeWidth={2.5}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
