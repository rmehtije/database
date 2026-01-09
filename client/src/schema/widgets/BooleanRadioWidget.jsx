export default function BooleanRadioWidget(props) {
  const {
    id,
    value,
    disabled,
    readonly,
    onChange,
    onBlur,
    onFocus,
    options,
  } = props;

  const yesLabel = options?.yesLabel ?? "Yes";
  const noLabel = options?.noLabel ?? "No";

  const handleChange = (newValue) => () => {
    if (!disabled && !readonly) {
      onChange(newValue);
    }
  };

  return (
    <div className="form-group">
      <div className="d-flex">
        <div className="custom-control custom-radio mr-3">
          <input
            type="radio"
            className="custom-control-input"
            id={`${id}_yes`}
            checked={value === true}
            disabled={disabled || readonly}
            onChange={handleChange(true)}
            onBlur={() => onBlur(id, true)}
            onFocus={() => onFocus(id, true)}
          />
          <label className="custom-control-label" htmlFor={`${id}_yes`}>
            {yesLabel}
          </label>
        </div>

        <div className="custom-control custom-radio">
          <input
            type="radio"
            className="custom-control-input"
            id={`${id}_no`}
            checked={value === false}
            disabled={disabled || readonly}
            onChange={handleChange(false)}
            onBlur={() => onBlur(id, false)}
            onFocus={() => onFocus(id, false)}
          />
          <label className="custom-control-label" htmlFor={`${id}_no`}>
            {noLabel}
          </label>
        </div>
      </div>
    </div>
  );
}
