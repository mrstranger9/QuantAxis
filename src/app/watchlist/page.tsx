import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

const watchlistData = [
  { symbol: 'AAPL', price: 172.25, change: '+1.50', changePercent: '+0.88%', volume: '95.5M', marketCap: '2.85T' },
  { symbol: 'TSLA', price: 180.01, change: '-2.50', changePercent: '-1.37%', volume: '105.2M', marketCap: '576.4B' },
  { symbol: 'AMZN', price: 185.99, change: '+2.10', changePercent: '+1.14%', volume: '45.3M', marketCap: '1.93T' },
  { symbol: 'GOOGL', price: 170.14, change: '+0.75', changePercent: '+0.44%', volume: '25.8M', marketCap: '2.12T' },
  { symbol: 'MSFT', price: 425.22, change: '-1.80', changePercent: '-0.42%', volume: '22.1M', marketCap: '3.16T' },
];

export default function WatchlistPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Watchlist</h1>
          <p className="text-muted-foreground mt-2">Create and manage your custom stock watchlists.</p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Stock
        </Button>
      </div>
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Symbol</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Daily Change</TableHead>
                <TableHead>Volume</TableHead>
                <TableHead>Market Cap</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {watchlistData.map((stock) => (
                <TableRow key={stock.symbol}>
                  <TableCell className="font-medium">{stock.symbol}</TableCell>
                  <TableCell>${stock.price}</TableCell>
                  <TableCell>
                    <span className={stock.change.startsWith('+') ? 'text-chart-1' : 'text-chart-2'}>
                      {stock.change} ({stock.changePercent})
                    </span>
                  </TableCell>
                  <TableCell>{stock.volume}</TableCell>
                  <TableCell>{stock.marketCap}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
