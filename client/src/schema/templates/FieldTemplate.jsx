import { getDefaultRegistry } from "@rjsf/core";

const WIDTH_MAP = {
  33: "col-4",
  50: "col-6",
  100: "col-12",
};

const {
  templates: { FieldTemplate: DefaultFieldTemplate },
} = getDefaultRegistry();

export default function FieldTemplate(props) {
  // console.log(props)

  // const width = uiSchema?.["ui:options"]?.width ?? 100;
  // const widthClass = WIDTH_MAP[width] ?? WIDTH_MAP[100];

  return <DefaultFieldTemplate {...props}/>;

}

// Example uiSchema usage:
// const uiSchema = {
//   firstName: {
//     "ui:options": { width: 33 },
//   },
//   lastName: {
//     "ui:options": { width: 55 },
//   },
//   email: {
//     "ui:options": { width: 100 },
//   },
// };
