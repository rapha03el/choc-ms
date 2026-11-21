<!DOCTYPE html>
<html>
<head>
    <title>Birthday List</title>
    <style>
        body { font-family: sans-serif; font-size: 14px; }
        h1 { text-align: center; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
        th { background: #f3f4f6; }
    </style>
</head>
<body>
    <h1>Birthday List - {{ $month }}</h1>

    <table>
        <thead>
            <tr>
                <th>Day</th>
                <th>Name</th>
                <th>Phone</th>
            </tr>
        </thead>
        <tbody>
            @forelse($members as $member)
                <tr>
                    <td>{{ \Carbon\Carbon::parse($member->birthday)->format('d') }}</td>
                    <td>{{ $member->name }}</td>
                    <td>{{ $member->phone ?? '-' }}</td>
                </tr>
            @empty
                <tr><td colspan="3" style="text-align: center;">No birthdays this month.</td></tr>
            @endforelse
        </tbody>
    </table>
</body>
</html>