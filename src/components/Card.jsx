export default function Card({ title, cancella }) {
  return (
    <div className="card">
      <button onClick={cancella} className="btn btn-danger">
        Cancella
      </button>
      <div className="card-body">
        <h4>{title}</h4>
      </div>
    </div>
  );
}
