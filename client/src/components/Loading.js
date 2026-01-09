export default function Loading() {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-body text-center py-5">
              <div className="spinner-border text-primary mb-3" role="status">
                <span className="sr-only">Loading...</span>
              </div>
              <h5>Loading Form from Baserow...</h5>
              <p className="text-muted">
                Please wait while we load the form structure.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
