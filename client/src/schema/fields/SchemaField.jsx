import { getDefaultRegistry } from "@rjsf/core";

const WIDTH_MAP = {
  33: "col-md-4",
  50: "col-md-6",
  66: "col-md-8",
  100: "col-md-12",
};

const {
  fields: { SchemaField: DefaultSchemaField },
} = getDefaultRegistry();

export default function StringField(props) {
  const { uiSchema: { "ui:options": uiOptions = {} } = {} } = props;

  const { width } = uiOptions;

  const widthClass = WIDTH_MAP[width] ?? WIDTH_MAP[100];

  return (
    <div className={widthClass}>
      <DefaultSchemaField {...props} />
    </div>
  );
}
