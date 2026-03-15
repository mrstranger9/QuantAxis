import BacktestingClient from './backtesting-client';

export const metadata = {
    title: 'Backtesting Engine | QuantAxis AI',
    description: 'Test your trading strategies against historical market data with our powerful backtesting engine.',
};

export default function BacktestingPage() {
    return <BacktestingClient />;
}
