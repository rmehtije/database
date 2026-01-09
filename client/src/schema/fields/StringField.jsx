import { getDefaultRegistry } from "@rjsf/core";

const WIDTH_MAP = {
  33: "col-4",
  50: "col-6",
  100: "col-12",
};

const {
  fields: { StringField: DefaultStringField },
} = getDefaultRegistry();

export default function StringField(props) {
  const { uiSchema: { "ui:options": uiOptions = {} } = {} } = props;

  const { width } = uiOptions;

  const widthClass = WIDTH_MAP[width] ?? WIDTH_MAP[100];

  return <DefaultStringField {...props} className={widthClass} />;
}
