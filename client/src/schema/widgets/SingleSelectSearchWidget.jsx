import { useEffect, useMemo, useRef, useState } from "react";

const SingleSelectSearchWidget = ({
  id,
  value,
  disabled,
  readonly,
  options,
  placeholder,
  onChange,
  rawErrors,
}) => {
  const { enumOptions = [] } = options;

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const rootRef = useRef(null);

  const selected = enumOptions.find((o) => o.value === value);

  const filteredOptions = useMemo(() => {
    const term = search.toLowerCase();
    return enumOptions.filter((opt) => opt.label.toLowerCase().includes(term));
  }, [enumOptions, search]);

  // Close on outside click
  useEffect(() => {
    const onClickOutside = (e) => {
      if (!rootRef.current?.contains(e.target)) {
        setOpen(false);
        setSearch("");
      }
    };

    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const handleSelect = (val) => {
    onChange(val);
    setOpen(false);
    setSearch("");
  };

  return (
    <div className="form-group" ref={rootRef}>
      {/* Select box */}
      <div
        id={id}
        className={`form-control d-flex align-items-center justify-content-between ${
          rawErrors?.length ? "is-invalid" : ""
        }`}
        style={{ cursor: "pointer" }}
        onClick={() => !disabled && !readonly && setOpen((o) => !o)}
      >
        <span className={selected ? "" : "text-muted"}>
          {selected?.label ?? placeholder ?? "Select"}
        </span>
        <span className="ml-2">&#9662;</span>
      </div>

      {/* Dropdown */}
      {open && !disabled && !readonly && (
        <div className="dropdown-menu show w-100 mt-1">
          <div className="px-2 py-1">
            <input
              type="text"
              className="form-control form-control-sm"
              placeholder="Search..."
              value={search}
              autoFocus
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div style={{ maxHeight: 200, overflowY: "auto" }}>
            {filteredOptions.length === 0 && (
              <div className="dropdown-item text-muted">No results</div>
            )}

            {filteredOptions.map((opt) => (
              <button
                type="button"
                key={opt.value}
                className={`dropdown-item ${
                  opt.value === value ? "active" : ""
                }`}
                onClick={() => handleSelect(opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {rawErrors?.length ? (
        <div className="invalid-feedback d-block">{rawErrors[0]}</div>
      ) : null}
    </div>
  );
};

export default SingleSelectSearchWidget;
