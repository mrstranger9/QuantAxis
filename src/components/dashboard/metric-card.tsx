'use client';

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface MetricCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  change?: string;
  changeColor?: string;
}

export function MetricCard({ title, value, icon: Icon, change, changeColor }: MetricCardProps) {
  return (
    <motion.div whileHover={{ y: -5 }}>
        <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
            <Icon className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">{value}</div>
            {change && (
            <p className={cn("text-xs text-muted-foreground", changeColor)}>
                {change}
            </p>
            )}
        </CardContent>
        </Card>
    </motion.div>
  );
}
