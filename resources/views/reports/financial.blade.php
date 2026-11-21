<!DOCTYPE html>
<html>
<head>
    <title>Financial Report</title>
    <style>
        body { font-family: sans-serif; font-size: 14px; }
        h1 { text-align: center; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
        th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
        th { background: #f3f4f6; }
        .total { font-weight: bold; background: #e5e7eb; }
    </style>
</head>
<body>
    <h1>Financial Statement - {{ $month }} {{ $year }}</h1>

    <h3>Income</h3>
    <table>
        <thead><tr><th>Category</th><th>Amount (GHS)</th></tr></thead>
        <tbody>
            @foreach($income as $category => $amount)
                <tr><td>{{ $category }}</td><td>{{ number_format($amount, 2) }}</td></tr>
            @endforeach
            <tr class="total"><td>Total Income</td><td>{{ number_format($totalIncome, 2) }}</td></tr>
        </tbody>
    </table>

    <h3>Expenses</h3>
    <table>
        <thead><tr><th>Category</th><th>Amount (GHS)</th></tr></thead>
        <tbody>
            @foreach($expenses as $category => $amount)
                <tr><td>{{ $category }}</td><td>{{ number_format($amount, 2) }}</td></tr>
            @endforeach
            <tr class="total"><td>Total Expenses</td><td>{{ number_format($totalExpense, 2) }}</td></tr>
        </tbody>
    </table>

    <h2 style="text-align: right;">Net Balance: GHS{{ number_format($netBalance, 2) }}</h2>
</body>
</html>