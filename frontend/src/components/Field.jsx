// Campo de formulário reutilizável (input ou select)
export default function Field({ label, as = 'input', options = [], ...props }) {
  return (
    <label className="field">
      <span>{label}</span>
      {as === 'select' ? (
        <select {...props}>
          {options.map((o) => {
            const { value, text } = typeof o === 'object' ? o : { value: o, text: o };
            return <option key={value} value={value}>{text}</option>;
          })}
        </select>
      ) : (
        <input {...props} />
      )}
    </label>
  );
}
