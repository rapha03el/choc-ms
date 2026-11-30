<!DOCTYPE html>
<html>
<head>
    <title>Financial Report</title>
    <style>
        body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 13px; color: #333; margin: 0; padding: 0; }
        .header { text-align: center; border-bottom: 2px solid #23366f; padding-bottom: 20px; margin-bottom: 30px; }
        .header h1 { color: #23366f; font-size: 24px; margin: 0 0 5px 0; text-transform: uppercase; letter-spacing: 1px; }
        .header p { color: #666; margin: 0; font-size: 14px; }
        .report-title { font-size: 18px; font-weight: bold; color: #23366f; margin-bottom: 20px; text-align: center; background: #f0f4f8; padding: 10px; border-radius: 5px; }
        
        .section { margin-bottom: 30px; }
        .section-title { font-size: 16px; font-weight: bold; color: #fff; background: #23366f; padding: 8px 15px; border-radius: 4px 4px 0 0; margin: 0; }
        
        table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
        th, td { padding: 10px 15px; border: 1px solid #ddd; text-align: left; }
        th { background: #f8f9fa; font-weight: bold; color: #555; }
        tr:nth-child(even) { background: #fdfdfd; }
        
        .total-row { font-weight: bold; background: #eef2f6 !important; color: #23366f; }
        .net-balance { text-align: right; font-size: 20px; font-weight: bold; color: #fff; background: #16a34a; padding: 15px; border-radius: 5px; margin-top: 20px; }
        .net-balance.loss { background: #dc2626; }
        
        .footer { text-align: center; color: #999; font-size: 11px; margin-top: 50px; border-top: 1px solid #eee; padding-top: 10px; }
    </style>
</head>
<body>

    <div class="header">
        <h1>Church of Christ</h1>
        <p>The Pillar and Foundation of the Truth</p>
    </div>

    <div class="report-title">Financial Statement - {{ $month }} {{ $year }}</div>

    <!-- INCOME SECTION -->
    <div class="section">
        <h3 class="section-title">Income</h3>
        <table>
            <thead>
                <tr>
                    <th>Category</th>
                    <th style="text-align: right;">Amount (GHS)</th>
                </tr>
            </thead>
            <tbody>
                @foreach($income as $category => $amount)
                    <tr>
                        <td>{{ $category }}</td>
                        <td style="text-align: right;">{{ number_format($amount, 2) }}</td>
                    </tr>
                @endforeach
                <tr class="total-row">
                    <td>Total Income</td>
                    <td style="text-align: right;">{{ number_format($totalIncome, 2) }}</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!-- EXPENSES SECTION -->
    <div class="section">
        <h3 class="section-title">Expenses</h3>
        <table>
            <thead>
                <tr>
                    <th>Category</th>
                    <th style="text-align: right;">Amount (GHS)</th>
                </tr>
            </thead>
            <tbody>
                @foreach($expenses as $category => $amount)
                    <tr>
                        <td>{{ $category }}</td>
                        <td style="text-align: right;">{{ number_format($amount, 2) }}</td>
                    </tr>
                @endforeach
                <tr class="total-row">
                    <td>Total Expenses</td>
                    <td style="text-align: right;">{{ number_format($totalExpense, 2) }}</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!-- NET BALANCE -->
    <div class="net-balance {{ $netBalance < 0 ? 'loss' : '' }}">
        Net Balance: GHS {{ number_format($netBalance, 2) }}
    </div>

    <div class="footer">
        Generated on {{ date('F j, Y, g:i a') }} by the Church of Christ Management System.
    </div>

</body>
</html>