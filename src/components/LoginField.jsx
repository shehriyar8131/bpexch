import { Form } from 'react-bootstrap'

export default function LoginField({
  id,
  name,
  icon,
  type = 'text',
  value,
  onChange,
  error,
  inputRef,
  inputClassName = '',
  trailing,
  ...inputProps
}) {
  const errorId = `${id}-error`

  return (
    <Form.Group className="login-field" controlId={id}>
      <div className={`login-input-wrap ${error ? 'is-invalid' : ''}`}>
        <Form.Control
          ref={inputRef}
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          name={name}
          required
          isInvalid={Boolean(error)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`login-input ${inputClassName} ${value ? 'has-val' : ''}`}
          {...inputProps}
        />
        <span className="login-focus" aria-hidden="true">
          <i className={`bi ${icon} login-icon`} />
        </span>
        {trailing}
      </div>
      {error ? (
        <p id={errorId} className="login-error" role="alert">
          {error}
        </p>
      ) : null}
    </Form.Group>
  )
}
