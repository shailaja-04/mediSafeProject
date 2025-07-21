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
import { HeartPulse, Droplet, Wind, Gauge, Wifi } from "lucide-react";
import type { Patient } from "@/lib/types";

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

export function HealthVitals({ vitalsHistory }: { vitalsHistory?: Patient["vitalsHistory"] }) {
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
