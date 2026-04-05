function SummaryCard({ title, amount, type }) {

  const styles = {
    balance: "bg-gradient-blue",
    income: "bg-gradient-green",
    expense: "bg-gradient-red"
  };

  return (
    <div className="col-md-4">
      <div className={`card text-white mb-3 shadow summary-card ${styles[type]}`}>
        <div className="card-body text-center">
          <h6 className="card-title">{title}</h6>
          <h2>₹ {amount.toLocaleString()}</h2>
        </div>
      </div>
    </div>
  );
}

export default SummaryCard;