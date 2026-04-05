import {
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell, Legend
} from "recharts";
import { transactions } from "../data/mockData";

function Charts() {

  //  Line Chart Data
  const lineData = transactions.map(t => ({
    date: t.date,
    amount: t.amount
  }));

  //  Pie Chart Data
  const categoryData = {};

  transactions.forEach(t => {
    if (t.type === "expense") {
      categoryData[t.category] =
        (categoryData[t.category] || 0) + t.amount;
    }
  });

  const pieData = Object.keys(categoryData).map(key => ({
    name: key,
    value: categoryData[key]
  }));

  const COLORS = ["#4facfe", "#43e97b", "#fa709a", "#f9d423"];

  return (
    <div className="row mt-5">

      {/*  Line Chart */}
      <div className="col-12 col-md-6 d-flex justify-content-center">
        <div>
          <h5 className="text-center mb-3"> Spending Trend</h5>
          <LineChart width={350} height={250} data={lineData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="amount"
              stroke="#4facfe"
              strokeWidth={2}
            />
          </LineChart>
        </div>
      </div>

      {/*  Pie Chart */}
      <div className="col-12 col-md-6 d-flex justify-content-center">
        <div>
          <h5 className="text-center mb-3">Expense Breakdown</h5>
          <PieChart width={350} height={250}>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              outerRadius={80}
              label
            >
              {pieData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Legend />
            <Tooltip />
          </PieChart>
        </div>
      </div>

    </div>
  );
}

export default Charts;