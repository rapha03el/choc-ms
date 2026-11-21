<!DOCTYPE html>
<html>
<head>
    <title>Attendance Report</title>
    <style>
        body { font-family: sans-serif; font-size: 14px; }
        h1 { text-align: center; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
        th { background: #f3f4f6; }
        .total { font-weight: bold; background: #e5e7eb; }
    </style>
</head>
<body>
    <h1>Attendance Summary - {{ $month }} {{ $year }}</h1>

    <table>
        <thead>
            <tr>
                <th>Date</th>
                <th>Adults</th>
                <th>Children</th>
                <th>Total</th>
            </tr>
        </thead>
        <tbody>
            @foreach($attendances as $record)
                <tr>
                    <td>{{ $record->date }}</td>
                    <td>{{ $record->adults_count }}</td>
                    <td>{{ $record->children_count }}</td>
                    <td>{{ $record->total_count }}</td>
                </tr>
            @endforeach
            <tr class="total">
                <td>Totals</td>
                <td>{{ $totalAdults }}</td>
                <td>{{ $totalChildren }}</td>
                <td>{{ $grandTotal }}</td>
            </tr>
        </tbody>
    </table>
</body>
</html>