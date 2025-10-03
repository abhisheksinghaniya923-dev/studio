import Header from '@/components/layout/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ArrowDown,
  ArrowUp,
  DollarSign,
  Hash,
  Percent,
  TrendingDown,
} from 'lucide-react';
import PerformanceChart from '@/components/dashboard/performance-chart';
import TradeHistoryTable from '@/components/dashboard/trade-history-table';
import TrendAnalysis from '@/components/dashboard/trend-analysis';

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          <MetricCard
            title="Daily P/L"
            value="$1,250.75"
            change="+15.2%"
            changeType="increase"
            icon={<DollarSign className="h-4 w-4 text-muted-foreground" />}
          />
          <MetricCard
            title="Trades Today"
            value="32"
            change="-10.5%"
            changeType="decrease"
            icon={<Hash className="h-4 w-4 text-muted-foreground" />}
          />
          <MetricCard
            title="Win Rate"
            value="68.75%"
            change="+2.1%"
            changeType="increase"
            icon={<Percent className="h-4 w-4 text-muted-foreground" />}
          />
          <MetricCard
            title="Max Drawdown"
            value="-$2,830.10"
            change="+3.4%"
            changeType="decrease"
            icon={<TrendingDown className="h-4 w-4 text-muted-foreground" />}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 md:gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 grid gap-4">
            <PerformanceChart />
            <TradeHistoryTable />
          </div>
          <div className="lg:col-span-1">
            <TrendAnalysis />
          </div>
        </div>
      </main>
    </div>
  );
}

type MetricCardProps = {
  title: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
  icon: React.ReactNode;
};

function MetricCard({
  title,
  value,
  change,
  changeType,
  icon,
}: MetricCardProps) {
  const isIncrease = changeType === 'increase';
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold font-headline">{value}</div>
        <p
          className={`text-xs ${
            isIncrease ? 'text-accent' : 'text-destructive'
          } flex items-center gap-1`}
        >
          {isIncrease ? (
            <ArrowUp className="h-3 w-3" />
          ) : (
            <ArrowDown className="h-3 w-3" />
          )}
          {change} from last period
        </p>
      </CardContent>
    </Card>
  );
}
