export default function AdminContainer({ children }) {
  return (
    <div className="row justify-content-center">
      <div className="col-12">
        <div className="card shadow-sm border-0">
          <div className="card-body">{children}</div>
        </div>
      </div>
    </div>
  );
}
