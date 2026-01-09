import MultiFileWidget from "./MultiFileWidget";
import MultiSelectWidget from "./MultiSelectWidget";
import DateWidget from "./DateWidget";
import SingleSelectSearchWidget from "./SingleSelectSearchWidget";
import BooleanRadioWidget from "./BooleanRadioWidget";

const widgets = {
  FileWidget: MultiFileWidget,
  MultiSelectWidget: MultiSelectWidget,
  DateWidget: DateWidget,
  SingleSelectSearchWidget: SingleSelectSearchWidget,
  BooleanRadioWidget: BooleanRadioWidget,
};

export default widgets;
