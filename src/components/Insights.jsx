import { transactions } from "../data/mockData";

function Insights() {

  //  Find highest spending category
  const categoryTotals = {};

  transactions.forEach(t => {
    if (t.type === "expense") {
      categoryTotals[t.category] =
        (categoryTotals[t.category] || 0) + t.amount;
    }
  });

  let highestCategory = "";
  let maxAmount = 0;

  for (let category in categoryTotals) {
    if (categoryTotals[category] > maxAmount) {
      maxAmount = categoryTotals[category];
      highestCategory = category;
    }
  }

  //  Income vs Expense
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="mt-5">
      <h4 className="text-center mb-3">Insights</h4>

      <div className="row mt-3 px-2">

        {/* Card 1 */}
        <div className="col-12 col-md-4 d-flex">
          <div className="card p-3 shadow-sm w-100 text-center d-flex justify-content-center">
            <h6 className="mb-2">Top Spending Category</h6>
            <p className="mb-0">
              You spent most on <strong>{highestCategory}</strong> <br />
              (₹ {maxAmount})
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-4 d-flex">
          <div className="card p-3 shadow-sm w-100 text-center d-flex justify-content-center">
            <h6 className="mb-2"> Income vs Expense</h6>
            <p className="mb-0">
              Income: <strong>₹ {income}</strong> <br />
              Expense: <strong>₹ {expense}</strong>
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-md-4 d-flex">
          <div className="card p-3 shadow-sm w-100 text-center d-flex justify-content-center">
            <h6 className="mb-2"> Observation</h6>
            <p className="mb-0">
              {income > expense
                ? "You are saving money! Keep it up! "
                : "Your expenses are higher than your income. Consider budgeting! "}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Insights;