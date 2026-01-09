export default function FormContainer({ tableInfo, children }) {
  return (
    <>
      <div className="row justify-content-center">
        <div className="col-lg-10 col-xl-8">
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body text-center py-4">
              <h1 className="h2 mb-2 text-primary">
                <i className="fas fa-table mr-2"></i>
                {tableInfo?.name || "Worker Form"}
              </h1>
              <p className="lead text-muted mb-0">
                Please fill out the form below to submit your data.
              </p>
            </div>
          </div>
          <div className="card shadow-sm border-0">
            <div className="card-body px-0">{children}</div>
          </div>
          <div className="card border-0 bg-light mt-4">
            <div className="card-body text-center py-3">
              <small className="text-muted">
                <i className="fas fa-info-circle mr-1"></i>
                This form is dynamically generated from your Baserow table
                structure.
                {tableInfo && ` Table: ${tableInfo.name}`}
              </small>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
