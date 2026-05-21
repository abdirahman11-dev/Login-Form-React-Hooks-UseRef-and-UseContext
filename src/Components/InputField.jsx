// A reusable, accessible input field with Bootstrap styling.
// Accepts a React ref via the `inputRef` prop.

export function InputField({
  id,
  label,
  type = "text",
  placeholder,
  inputRef,
  autoFocus,
}) {
  return (
    <div className="mb-3">
      <label
        htmlFor={id}
        className="form-label fw-semibold text-secondary small"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        className="form-control form-control-lg shadow-none"
        placeholder={placeholder}
        ref={inputRef}
        autoFocus={autoFocus}
        style={{ borderRadius: "10px", border: "1.5px solid #dee2e6" }}
      />
    </div>
  );
}
