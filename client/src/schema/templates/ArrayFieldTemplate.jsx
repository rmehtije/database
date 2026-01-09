import ArrayFieldItemTemplate from "./ArrayFieldItemTemplate";

export default function ArrayFieldTemplate(props) {
  const { items, canAdd, onAddClick, className, disabled, readonly, title } =
    props;

  return (
    <div className={className}>
      <h4>{title}</h4>
      {items.map(({key, ...rest}) => (
        <ArrayFieldItemTemplate
          key={key}
          {...rest}
          disabled={disabled}
          readonly={readonly}
        />
      ))}

      {canAdd && !disabled && !readonly && (
        <div style={{ marginTop: 12 }}>
          <button
            type="button"
            onClick={onAddClick}
            style={{
              padding: "8px 16px",
              borderRadius: 6,
              border: "1px dashed #1976d2",
              background: "transparent",
              color: "#1976d2",
              cursor: "pointer",
            }}
          >
            + Add {title}
          </button>
        </div>
      )}
    </div>
  );
}
