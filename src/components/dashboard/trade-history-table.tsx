import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { tradeHistory } from '@/lib/data';

export default function TradeHistoryTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Recent Trades</CardTitle>
        <CardDescription>
          A log of your most recent trading activities.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Pair</TableHead>
              <TableHead className="hidden sm:table-cell">Type</TableHead>
              <TableHead className="hidden sm:table-cell">Amount</TableHead>
              <TableHead className="hidden md:table-cell">Date</TableHead>
              <TableHead className="text-right">P/L ($)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tradeHistory.map((trade) => (
              <TableRow key={trade.id}>
                <TableCell>
                  <div className="font-medium">{trade.pair}</div>
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                  <Badge
                    variant={trade.type === 'Buy' ? 'default' : 'secondary'}
                    className={`${
                      trade.type === 'Buy'
                        ? 'bg-accent text-accent-foreground hover:bg-accent/80'
                        : 'bg-destructive/80 text-destructive-foreground hover:bg-destructive/70'
                    }`}
                  >
                    {trade.type}
                  </Badge>
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                  {trade.amount}
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  {trade.date}
                </TableCell>
                <TableCell
                  className={`text-right font-medium ${
                    trade.pnl >= 0 ? 'text-accent' : 'text-destructive'
                  }`}
                >
                  {trade.pnl.toFixed(2)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
