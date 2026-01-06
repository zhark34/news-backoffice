import { Modal, Button, Form, FloatingLabel, Spinner } from "react-bootstrap";

export default function PasswordModal({
  show,
  onClose,
  onConfirm,
  password,
  setPassword,
  error,
  isSubmitting,
  confirmText = "Confirmar"
}) {
  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Confirmar cambios</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <p>Por favor, ingresa tu contraseña para continuar.</p>

        <FloatingLabel controlId="password" label="Contraseña">
          <Form.Control
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            isInvalid={!!error}
          />
          <Form.Control.Feedback type="invalid">
            {error}
          </Form.Control.Feedback>
        </FloatingLabel>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onClose} disabled={isSubmitting}>
          Cancelar
        </Button>

        <Button
          variant="primary"
          onClick={onConfirm}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Spinner size="sm" animation="border" className="me-2" />
              Guardando...
            </>
          ) : (
            confirmText
          )}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
