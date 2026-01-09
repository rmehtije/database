export default function ArrayFieldTitleTemplate(props) {
  console.log(props);
  const { title, index } = props;

  const arrayTitle = title ? (
    <h3>
      {title} {index}
    </h3>
  ) : null;

  return arrayTitle;
}
