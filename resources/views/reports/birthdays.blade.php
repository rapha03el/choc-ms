<!DOCTYPE html>
<html>
<head>
    <title>Birthday List</title>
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
        
        .footer { text-align: center; color: #999; font-size: 11px; margin-top: 50px; border-top: 1px solid #eee; padding-top: 10px; }
    </style>
</head>
<body>

    <div class="header">
        <h1>Church of Christ</h1>
        <p>The Pillar and Foundation of the Truth</p>
    </div>

    <div class="report-title">Birthday Celebrants - {{ $month }}</div>

    <table>
        <thead>
            <tr>
                <th style="width: 15%;">Day</th>
                <th>Name</th>
                <th>Phone Number</th>
            </tr>
        </thead>
        <tbody>
            @forelse($members as $member)
                <tr>
                    <td style="font-weight: bold; color: #23366f;">{{ \Carbon\Carbon::parse($member->birthday)->format('jS') }}</td>
                    <td>{{ $member->name }}</td>
                    <td>{{ $member->phone ?? 'N/A' }}</td>
                </tr>
            @empty
                <tr>
                    <td colspan="3" style="text-align: center; padding: 30px;">No birthdays this month.</td>
                </tr>
            @endforelse
        </tbody>
    </table>

    <div class="footer">
        Generated on {{ date('F j, Y, g:i a') }} by the Church of Christ Management System.
    </div>

</body>
</html>