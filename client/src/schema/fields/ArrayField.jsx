import { getDefaultRegistry } from "@rjsf/core";

const {
  fields: { ArrayField: DefaultArrayField },
} = getDefaultRegistry();

export default function ArrayField(props) {
  return <DefaultArrayField {...props} />;
}
