'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import EquityCurveChart from "@/components/dashboard/equity-curve-chart";
import { DollarSign, Percent, PieChart, Target } from "lucide-react";
import { MetricCard } from "@/components/dashboard/metric-card";
import SectorAllocationChart from "@/components/portfolio/sector-allocation-chart";
import PerformanceTable from "@/components/portfolio/performance-table";

const portfolioEquityData = [
    { date: '2023-04-01', portfolio: 100000, benchmark: 100000 },
    { date: '2023-05-01', portfolio: 105000, benchmark: 102000 },
    { date: '2023-06-01', portfolio: 110000, benchmark: 108000 },
    { date: '2023-07-01', portfolio: 112000, benchmark: 110000 },
    { date: '2023-08-01', portfolio: 118000, benchmark: 115000 },
    { date: '2023-09-01', portfolio: 116000, benchmark: 113000 },
    { date: '2023-10-01', portfolio: 122000, benchmark: 118000 },
    { date: '2023-11-01', portfolio: 128000, benchmark: 124000 },
    { date: '2023-12-01', portfolio: 135000, benchmark: 129000 },
    { date: '2024-01-01', portfolio: 138000, benchmark: 132000 },
    { date: '2024-02-01', portfolio: 145000, benchmark: 138000 },
    { date: '2024-03-01', portfolio: 152000, benchmark: 142000 },
];

export default function PortfolioAnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Portfolio Analytics</h1>
        <p className="text-muted-foreground mt-2">Detailed analytics and performance metrics for your portfolio.</p>
      </div>

       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Value"
          value="$152,000.00"
          icon={DollarSign}
          change="+1.5% today"
          changeColor="text-chart-1"
        />
        <MetricCard
          title="Overall Return"
          value="+52.0%"
          icon={Percent}
          change="+$52,000.00 all time"
        />
        <MetricCard
          title="Sharpe Ratio"
          value="1.82"
          icon={PieChart}
        />
        <MetricCard
          title="Max Drawdown"
          value="-8.2%"
          icon={Target}
        />
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Portfolio Equity Curve</CardTitle>
            <CardDescription>Your portfolio's value over the last year.</CardDescription>
          </CardHeader>
          <CardContent>
            <EquityCurveChart data={portfolioEquityData} />
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Sector Allocation</CardTitle>
            <CardDescription>Breakdown of your portfolio by industry sector.</CardDescription>
          </CardHeader>
          <CardContent>
            <SectorAllocationChart />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Performance Details</CardTitle>
          <CardDescription>Key performance indicators for your portfolio.</CardDescription>
        </CardHeader>
        <CardContent>
          <PerformanceTable />
        </CardContent>
      </Card>
    </div>
  );
}
