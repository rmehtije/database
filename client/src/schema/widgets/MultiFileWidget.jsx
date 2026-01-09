import React, { useState } from "react";
import { upload } from "../../api/database";

const MultiFileWidget = (props) => {
  const [uploading, setUploading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const handleFileChange = async (event) => {
    const files = Array.from(event.target.files);
    if (files.length === 0) return;

    setUploading(true);

    try {
      const uploadResponse = await upload(files);
      const newFiles = uploadResponse.files;

      const allFiles = [...uploadedFiles, ...newFiles];
      setUploadedFiles(allFiles);

      props.onChange(allFiles);
    } catch (error) {
      console.error("File upload failed:", error);
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  const handleRemove = (index) => {
    const newFiles = uploadedFiles.filter((_, i) => i !== index);
    setUploadedFiles(newFiles);
    props.onChange(newFiles);
  };

  return (
    <div className="multi-file-widget">
      <div className="file-upload-area mb-3">
        <input
          type="file"
          className="form-control-file"
          onChange={handleFileChange}
          disabled={uploading || props.disabled}
          accept={props.options?.accept || "*"}
          multiple={props.multiple !== false}
        />
        {uploading && (
          <div className="mt-2">
            <div
              className="spinner-border spinner-border-sm text-primary mr-2"
              role="status"
            >
              <span className="sr-only">Uploading...</span>
            </div>
            <small className="text-muted">Uploading files...</small>
          </div>
        )}
      </div>

      {uploadedFiles.length > 0 && (
        <div className="uploaded-files">
          <h6 className="mb-3">Uploaded Files:</h6>
          {uploadedFiles.map((file, index) => (
            <div key={index} className="file-preview card mb-2">
              <div className="card-body py-2">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <i className={`fas fa-file mr-2 text-primary`}></i>
                    <span className="file-name">{file.originalName}</span>
                    <small className="text-muted ml-2">
                      ({(file.size / 1024).toFixed(1)} KB)
                    </small>
                  </div>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleRemove(index)}
                    disabled={props.disabled}
                  >
                    <i className="glyphicon glyphicon-remove"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {props.rawErrors && (
        <div className="invalid-feedback d-block">
          {props.rawErrors.join(", ")}
        </div>
      )}
    </div>
  );
};

export default MultiFileWidget;
