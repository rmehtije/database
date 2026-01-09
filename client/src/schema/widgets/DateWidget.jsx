import { useMemo } from "react";
import Flatpickr from "react-flatpickr";
import dayjs from "dayjs";

const DateWidget = ({
  id,
  value,
  disabled,
  readonly,
  onChange,
  options = {},
}) => {
  const {
    disablePast,
    disableFuture,
    placeholder,
    dateFormat = "d.m.Y", // flatpickr format
  } = options;

  const selectedValue = value ? [dayjs(value).toDate()] : [];

  const config = useMemo(() => {
    const today = new Date();
    const minDate = disablePast ? today : undefined;
    const maxDate = disableFuture ? today : undefined;

    return {
      dateFormat,
      minDate,
      maxDate,
      allowInput: false,
      disableMobile: true,
    };
  }, [disablePast, disableFuture, dateFormat]);

  const handleChange = (dates) => {
    const date = dates[0] ?? date;

    if (!date) return onChange(undefined);

    onChange(dayjs(date).format("YYYY-MM-DD"));
  };

  return (
    <div className="form-group">
      <Flatpickr
        id={id}
        className="form-control"
        value={selectedValue}
        options={config}
        onChange={handleChange}
        placeholder={placeholder}
        disabled={disabled || readonly}
      />
    </div>
  );
};

export default DateWidget;
