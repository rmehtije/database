import React from "react";

export default function ArrayFieldItemTemplate(props) {
  const {
    children,
    className,
    hasRemove,
    index,
    onDropIndexClick,
    disabled,
    readonly,
  } = props;
  console.log(props);

  return (
    <div className={className} style={{ position: "relative" }}>
      {hasRemove && !disabled && !readonly && (
        <button
          type="button"
          onClick={onDropIndexClick(index)}
          style={{
            position: "absolute",
            top: 8,
            right: 8,
            border: "none",
            background: "transparent",
            cursor: "pointer",
            fontSize: 18,
            lineHeight: 1,
            zIndex: 1,
          }}
          aria-label="Remove item"
        >
          ✕
        </button>
      )}

      {React.cloneElement(children, {
        uiSchema: {
          ...children.props.uiSchema,
          "ui:options": {
            ...children.props.uiSchema?.["ui:options"],
            isArrayItem: true,
          },
        },
      })}
    </div>
  );
}
