'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlusCircle, Trash2 } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";

const initialAlerts = [
  { id: 1, stock: 'AAPL', condition: 'Price > $180', method: 'Email', active: true },
  { id: 2, stock: 'TSLA', condition: 'RSI(14) < 30', method: 'Push', active: true },
  { id: 3, stock: 'GOOGL', condition: 'Price < $165', method: 'Email', active: false },
  { id: 4, stock: 'AMZN', condition: 'MACD crosses above Signal', method: 'SMS', active: true },
];

export default function AlertsPage() {
  const [alerts, setAlerts] = useState(initialAlerts);

  const toggleAlert = (id: number) => {
    setAlerts(currentAlerts => currentAlerts.map(alert => 
      alert.id === id ? { ...alert, active: !alert.active } : alert
    ));
  };
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Alerts</h1>
          <p className="text-muted-foreground mt-2">Set up and manage your trading alerts.</p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create Alert
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Your Alerts</CardTitle>
          <CardDescription>Manage your active and inactive trading alerts.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Stock</TableHead>
                <TableHead>Condition</TableHead>
                <TableHead>Notification Method</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {alerts.map((alert) => (
                <TableRow key={alert.id}>
                  <TableCell className="font-medium">{alert.stock}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{alert.condition}</Badge>
                  </TableCell>
                  <TableCell>{alert.method}</TableCell>
                  <TableCell className="text-center">
                    <Switch checked={alert.active} onCheckedChange={() => toggleAlert(alert.id)} aria-label="Toggle alert" />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
