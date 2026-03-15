import SignalEngineClient from './signal-engine-client';

export default function SignalEnginePage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">AI Signal Engine</h1>
                <p className="text-muted-foreground">Generate trading signals powered by advanced AI models.</p>
            </div>
            <SignalEngineClient />
        </div>
    );
}
