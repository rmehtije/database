"use client";

import React, { useState, useRef, useEffect } from "react";

const getValue = (option) => option.value ?? option;
const getLabel = (option) => option.label ?? option;

const SimpleMultiSelectWidget = (props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef(null);

  const selectedValues = Array.isArray(props.value) ? props.value : [];
  const options = props.schema.items?.enum || [];

  const filteredOptions = searchTerm
    ? options.filter((option) =>
        getValue(option).toLowerCase().includes(searchTerm.toLowerCase())
      )
    : options;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        setSearchTerm("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleToggle = () => {
    setIsOpen(!isOpen);
    setSearchTerm("");
  };

  const handleOptionToggle = (value) => {
    const newSelectedValues = selectedValues.includes(value)
      ? selectedValues.filter((v) => v !== value)
      : [...selectedValues, value];


    props.onChange(newSelectedValues);
  };

  const handleRemove = (value, e) => {
    e.stopPropagation();
    const newSelectedValues = selectedValues.filter((v) => v !== value);
    props.onChange(newSelectedValues);
  };

  const clearAll = (e) => {
    e.stopPropagation();
    props.onChange([]);
  };

  return (
    <div className="simple-multiselect-widget" ref={dropdownRef}>
      {/* Hidden select for form accessibility */}
      <select
        multiple
        style={{ display: "none" }}
        value={selectedValues}
        readOnly
      />

      {/* Dropdown trigger */}
      <div
        className={`form-control ${isOpen ? "border-primary" : ""} ${
          props.rawErrors ? "is-invalid" : ""
        }`}
        onClick={handleToggle}
        style={{
          cursor: "pointer",
          minHeight: "38px",
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "4px",
          padding: "6px 12px",
        }}
      >
        {selectedValues.length === 0 ? (
          <span className="text-muted">
            {props.placeholder || "Select options..."}
          </span>
        ) : (
          selectedValues.map((label, index) => (
            <span key={index} className="badge badge-primary mr-1 mb-1">
              {label}
              <span
                className="ml-1"
                style={{ cursor: "pointer" }}
                onClick={(e) => handleRemove(selectedValues[index], e)}
              >
                x
              </span>
            </span>
          ))
        )}
      </div>

      {/* Dropdown menu */}
      {isOpen && (
        <div className="border bg-white mt-1 rounded shadow-sm">
          {/* Search box */}
          <div className="p-2 border-bottom">
            <input
              type="text"
              className="form-control form-control-sm"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onClick={(e) => e.stopPropagation()}
            />
          </div>

          {/* Options list */}
          <div style={{ maxHeight: "200px", overflowY: "auto" }}>
            {filteredOptions.length === 0 ? (
              <div className="p-3 text-center text-muted">No options found</div>
            ) : (
              filteredOptions.map((option, index) => (
                <div
                  key={index}
                  className="p-2 border-bottom"
                  style={{ cursor: "pointer" }}
                  onClick={() => handleOptionToggle(getValue(option))}
                >
                  <div className="form-check mb-0">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      checked={selectedValues.includes(getValue(option))}
                      onChange={() => {}} // Read-only, handled by parent div
                    />
                    <label className="form-check-label mb-0">
                      {getLabel(option)}
                    </label>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Selection info */}
          <div className="p-2 bg-light border-top">
            <small className="text-muted">
              {selectedValues.length} selected
            </small>
            {selectedValues.length > 0 && (
              <button
                type="button"
                className="btn btn-sm btn-link text-danger p-0 ml-2"
                onClick={clearAll}
              >
                Clear all
              </button>
            )}
          </div>
        </div>
      )}

      {/* Error message */}
      {props.rawErrors && (
        <div className="invalid-feedback d-block">
          {props.rawErrors.join(", ")}
        </div>
      )}

      {/* Help text */}
      {props.schema.description && (
        <small className="form-text text-muted">
          {props.schema.description}
        </small>
      )}
    </div>
  );
};

export default SimpleMultiSelectWidget;
