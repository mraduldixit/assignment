import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
    { year: 2016, value: 10 },
    { year: 2017, value: 15 },
    { year: 2018, value: 20 },
    { year: 2019, value: 25 },
    { year: 2020, value: 18 },
    { year: 2021, value: 30 },
    { year: 2022, value: 28 },
];

export default function ChartSection() {
    return (
        <div className="bg-white border shadow rounded-2xl shadow p-6 h-full">
            <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold">All Balance</h2>
                <p><span className="text-sm text-green-600">●</span>
                    <span className="p-2">No.of. Transaction Count</span></p>
            </div>
            <ResponsiveContainer width="100%" height={200}>
                <LineChart data={data}>
                    <Line type="monotone" dataKey="value" stroke="#ffffffff" strokeWidth={2} />
                    <CartesianGrid stroke="#e5e7eb" strokeDasharray="5 5" />
                    <XAxis dataKey="year" />
                    <YAxis />
                    <Tooltip />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
