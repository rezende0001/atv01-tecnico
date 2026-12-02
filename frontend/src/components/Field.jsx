// Campo de formulário reutilizável (input, select ou textarea)
export default function Field({ label, as = 'input', options = [], className = '', ...props }) {
  return (
    <label className={`field ${className}`}>
      <span>{label}</span>
      {as === 'select' && (
        <select {...props}>
          {options.map((o) => {
            const { value, text } = typeof o === 'object' ? o : { value: o, text: o };
            return <option key={value} value={value}>{text}</option>;
          })}
        </select>
      )}
      {as === 'textarea' && <textarea rows={2} {...props} />}
      {as === 'input' && <input {...props} />}
    </label>
  );
}
