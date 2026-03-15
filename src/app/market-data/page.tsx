import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AreaChart, TrendingDown, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

const topGainers = [
  { symbol: 'NVDA', price: 950.02, change: '+25.43', changePercent: '+2.75%' },
  { symbol: 'AMZN', price: 185.99, change: '+2.10', changePercent: '+1.14%' },
  { symbol: 'AAPL', price: 172.25, change: '+1.50', changePercent: '+0.88%' },
  { symbol: 'GOOGL', price: 170.14, change: '+0.75', changePercent: '+0.44%' },
];

const topLosers = [
  { symbol: 'TSLA', price: 180.01, change: '-2.50', changePercent: '-1.37%' },
  { symbol: 'MSFT', price: 425.22, change: '-1.80', changePercent: '-0.42%' },
  { symbol: 'META', price: 471.94, change: '-3.45', changePercent: '-0.72%' },
  { symbol: 'JPM', price: 198.55, change: '-0.88', changePercent: '-0.44%' },
];

const stocks = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 172.25, change: '+1.50', changePercent: '+0.88%', marketCap: '2.85T' },
  { symbol: 'TSLA', name: 'Tesla, Inc.', price: 180.01, change: '-2.50', changePercent: '-1.37%', marketCap: '576.4B' },
  { symbol: 'AMZN', name: 'Amazon.com, Inc.', price: 185.99, change: '+2.10', changePercent: '+1.14%', marketCap: '1.93T' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 170.14, change: '+0.75', changePercent: '+0.44%', marketCap: '2.12T' },
  { symbol: 'MSFT', name: 'Microsoft Corporation', price: 425.22, change: '-1.80', changePercent: '-0.42%', marketCap: '3.16T' },
  { symbol: 'NVDA', name: 'NVIDIA Corporation', price: 950.02, change: '+25.43', changePercent: '+2.75%', marketCap: '2.37T' },
];

const forex = [
    { pair: 'EUR/USD', price: 1.0856, change: '+0.0012', changePercent: '+0.11%' },
    { pair: 'USD/JPY', price: 151.65, change: '-0.25', changePercent: '-0.16%' },
    { pair: 'GBP/USD', price: 1.2647, change: '+0.0021', changePercent: '+0.17%' },
    { pair: 'USD/CAD', price: 1.3572, change: '-0.0009', changePercent: '-0.07%' },
];

const crypto = [
    { symbol: 'BTC', name: 'Bitcoin', price: 70543.21, change: '+1234.56', changePercent: '+1.78%', marketCap: '1.38T' },
    { symbol: 'ETH', name: 'Ethereum', price: 3567.89, change: '-54.32', changePercent: '-1.50%', marketCap: '428.5B' },
    { symbol: 'SOL', name: 'Solana', price: 195.43, change: '+10.12', changePercent: '+5.45%', marketCap: '86.9B' },
];

export default function MarketDataPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Market Data</h1>
        <p className="text-muted-foreground mt-2">Real-time overview of financial markets.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <MarketMoversCard title="Top Gainers" data={topGainers} icon={TrendingUp} color="text-chart-1" />
        <MarketMoversCard title="Top Losers" data={topLosers} icon={TrendingDown} color="text-chart-2" />
      </div>

      <Tabs defaultValue="stocks">
        <TabsList>
          <TabsTrigger value="stocks">US Stocks</TabsTrigger>
          <TabsTrigger value="forex">Forex</TabsTrigger>
          <TabsTrigger value="crypto">Cryptocurrency</TabsTrigger>
        </TabsList>
        <TabsContent value="stocks">
            <MarketDataTable title="US Stocks" data={stocks} headers={["Symbol", "Name", "Price", "Change", "Market Cap"]}
             rows={s => [s.symbol, s.name, `$${s.price}`, <span key={`${s.symbol}-change`} className={s.change.startsWith('+') ? 'text-chart-1' : 'text-chart-2'}>{s.change} ({s.changePercent})</span>, s.marketCap]} />
        </TabsContent>
        <TabsContent value="forex">
            <MarketDataTable title="Forex" data={forex} headers={["Pair", "Price", "Change"]}
            rows={f => [f.pair, f.price, <span key={`${f.pair}-change`} className={f.change.startsWith('+') ? 'text-chart-1' : 'text-chart-2'}>{f.change} ({f.changePercent})</span>]} />
        </TabsContent>
        <TabsContent value="crypto">
            <MarketDataTable title="Cryptocurrency" data={crypto} headers={["Symbol", "Name", "Price", "Change", "Market Cap"]}
            rows={c => [c.symbol, c.name, `$${c.price.toLocaleString()}`, <span key={`${c.symbol}-change`} className={c.change.startsWith('+') ? 'text-chart-1' : 'text-chart-2'}>{c.change} ({c.changePercent})</span>, c.marketCap]} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function MarketMoversCard({ title, data, icon: Icon, color }: { title: string, data: any[], icon: React.ElementType, color: string }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Icon className={cn("h-6 w-6", color)} />
                    {title}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Symbol</TableHead>
                            <TableHead className="text-right">Price</TableHead>
                            <TableHead className="text-right">Change</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data.map((stock) => (
                            <TableRow key={stock.symbol}>
                                <TableCell className="font-medium">{stock.symbol}</TableCell>
                                <TableCell className="text-right">${stock.price.toFixed(2)}</TableCell>
                                <TableCell className={cn("text-right", color)}>
                                    {stock.change} ({stock.changePercent})
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}

function MarketDataTable({ title, data, headers, rows }: { title: string, data: any[], headers: string[], rows: (item: any) => React.ReactNode[] }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <AreaChart className="h-6 w-6" />
                    {title}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            {headers.map(h => <TableHead key={h}>{h}</TableHead>)}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data.map((item, index) => (
                            <TableRow key={index}>
                                {rows(item).map((cell, cellIndex) => (
                                    <TableCell key={cellIndex} className={cellIndex === 0 ? "font-medium" : ""}>{cell}</TableCell>
                                ))}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
