import { getDefaultRegistry } from "@rjsf/core";

const {
  fields: { ObjectField: DefaultObjectField },
} = getDefaultRegistry();

export default function ObjectField(props) {
  // console.log(props)
  return (
    // <div className="row">
      <DefaultObjectField {...props} />
    // </div>
  );
}
