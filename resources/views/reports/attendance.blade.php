<!DOCTYPE html>
<html>
<head>
    <title>Attendance Report</title>
    <style>
        body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 13px; color: #333; margin: 0; padding: 0; }
        .header { text-align: center; border-bottom: 2px solid #23366f; padding-bottom: 20px; margin-bottom: 30px; }
        .header h1 { color: #23366f; font-size: 24px; margin: 0 0 5px 0; text-transform: uppercase; letter-spacing: 1px; }
        .header p { color: #666; margin: 0; font-size: 14px; }
        .report-title { font-size: 18px; font-weight: bold; color: #23366f; margin-bottom: 20px; text-align: center; background: #f0f4f8; padding: 10px; border-radius: 5px; }
        
        table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
        th, td { padding: 10px 15px; border: 1px solid #ddd; text-align: left; }
        th { background: #23366f; color: #fff; font-weight: bold; }
        tr:nth-child(even) { background: #fdfdfd; }
        
        .total-row { font-weight: bold; background: #eef2f6 !important; color: #23366f; }
        .grand-total { text-align: right; font-size: 18px; font-weight: bold; color: #fff; background: #23366f; padding: 15px; border-radius: 5px; margin-top: 20px; }
        
        .footer { text-align: center; color: #999; font-size: 11px; margin-top: 50px; border-top: 1px solid #eee; padding-top: 10px; }
    </style>
</head>
<body>

    <div class="header">
        <h1>Church of Christ</h1>
        <p>The Pillar and Foundation of the Truth</p>
    </div>

    <div class="report-title">Attendance Summary - {{ $month }} {{ $year }}</div>

    <table>
        <thead>
            <tr>
                <th>Date</th>
                <th style="text-align: center;">Adults</th>
                <th style="text-align: center;">Children</th>
                <th style="text-align: right;">Total</th>
            </tr>
        </thead>
        <tbody>
            @foreach($attendances as $record)
                <tr>
                    <td>{{ \Carbon\Carbon::parse($record->date)->format('l, M j, Y') }}</td>
                    <td style="text-align: center;">{{ $record->adults_count }}</td>
                    <td style="text-align: center;">{{ $record->children_count }}</td>
                    <td style="text-align: right; font-weight: bold;">{{ $record->total_count }}</td>
                </tr>
            @endforeach
            <tr class="total-row">
                <td>Totals</td>
                <td style="text-align: center;">{{ $totalAdults }}</td>
                <td style="text-align: center;">{{ $totalChildren }}</td>
                <td style="text-align: right;">{{ $grandTotal }}</td>
            </tr>
        </tbody>
    </table>

    <div class="grand-total">
        Total Monthly Attendance: {{ $grandTotal }} People
    </div>

    <div class="footer">
        Generated on {{ date('F j, Y, g:i a') }} by the Church of Christ Management System.
    </div>

</body>
</html>