const RowWrapper = ({ children }) => (
  <div
    style={{
      border: "1px solid #dee2e6",
      borderRadius: 5,
      padding: 15,
      marginBottom: 15,
    }}
  >
    {children}
  </div>
);

const ObjectFieldContent = ({ title, id, className, properties }) => (
  <>
    {title && <h4>{title}</h4>}
    <fieldset id={id} className={className}>
      {properties.map(({ content }) => content)}
    </fieldset>
  </>
);

export default function ObjectFieldTemplate({
  properties,
  idSchema: { $id },
  title,
  uiSchema,
}) {
  const isArrayItem = uiSchema?.["ui:options"]?.isArrayItem;

  const isRoot = $id === "root";
  const fieldsetClassName = isRoot ? "" : "row";

  const content = (
    <ObjectFieldContent
      title={title}
      id={$id}
      className={fieldsetClassName}
      properties={properties}
    />
  );

  return isRoot || isArrayItem ? content : <RowWrapper>{content}</RowWrapper>;
}
