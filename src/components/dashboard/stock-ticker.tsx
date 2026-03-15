'use client';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const stocks = [
  { symbol: 'AAPL', price: 172.25, change: '+1.50', changePercent: '+0.88%' },
  { symbol: 'TSLA', price: 180.01, change: '-2.50', changePercent: '-1.37%' },
  { symbol: 'AMZN', price: 185.99, change: '+2.10', changePercent: '+1.14%' },
  { symbol: 'GOOGL', price: 170.14, change: '+0.75', changePercent: '+0.44%' },
  { symbol: 'MSFT', price: 425.22, change: '-1.80', changePercent: '-0.42%' },
  { symbol: 'NVDA', price: 950.02, change: '+25.43', changePercent: '+2.75%' },
  { symbol: 'META', price: 471.94, change: '-3.45', changePercent: '-0.72%' },
  { symbol: 'JPM', price: 198.55, change: '+0.88', changePercent: '+0.44%' },
];

const duplicatedStocks = [...stocks, ...stocks];

export default function StockTicker() {
  const tickerVariants = {
    animate: {
      x: [0, -1536], // width of one set of stocks (192px per stock * 8 stocks)
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: 40,
          ease: "linear",
        },
      },
    },
  };

  return (
    <div className="relative w-full overflow-hidden whitespace-nowrap bg-card border-y border-border">
      <motion.div
        className="flex"
        variants={tickerVariants}
        animate="animate"
      >
        {duplicatedStocks.map((stock, index) => (
          <div key={index} className="flex-shrink-0 w-48 p-2 border-r border-border">
            <div className="flex items-baseline gap-2">
                <p className="font-bold text-md">{stock.symbol}</p>
                <p className={cn("font-semibold", stock.change.startsWith('+') ? 'text-chart-1' : 'text-chart-2')}>
                    ${stock.price}
                </p>
            </div>
            <div className="flex items-center gap-1 text-xs">
              {stock.change.startsWith('+') ? <TrendingUp className="h-3 w-3 text-chart-1"/> : <TrendingDown className="h-3 w-3 text-chart-2"/>}
              <span className={cn(stock.change.startsWith('+') ? 'text-chart-1' : 'text-chart-2')}>
                {stock.change} ({stock.changePercent})
              </span>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
