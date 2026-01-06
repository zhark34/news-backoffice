import { updateName } from '../services/NameUpdate';
import { UpdateNameValidations } from '../utils/validations/UpdateNameValidations';
import { HandleUpdateNameResponse } from '../utils/handle_response/UpdateHandleResponse';
import { useState } from 'react';
import { Form, Button, Row, Col, FloatingLabel, Modal } from 'react-bootstrap';


export default function UpdateNameComponent() {

    const [name, setName] = useState(localStorage.getItem('name'));
    const [password, setPassword] = useState("");
    const [passwordError, setPasswordError] = useState("");
    
    const [showModal, setShowModal] = useState(false);

    const handleInitialSubmit = async (e) => {
        e.preventDefault();
        setPasswordError("");

        try {
            UpdateNameValidations({name});
            setShowModal(true);
        } catch (error) {
            console.error("Error en el nombre:", error);
        }
    };

    const handleClose = () => {
        setShowModal(false);
        setPassword("");
        setPasswordError("");
    };

    const onSaveName = async () => {
        if (!password) {
            setPasswordError("Debes ingresar tu contraseña para guardar los cambios.");
            return;
        }

        try {
            const nameResponse = await updateName(name, password);

            console.log(nameResponse)

            HandleUpdateNameResponse(nameResponse);
            
            handleClose();

        } catch (error) {
            await HandleUpdateNameResponse(error);
        }
    };

    return (
        <div className="mb-4">
            <div className="pconfig-section-label">Información Básica</div>
            
            <Form onSubmit={handleInitialSubmit}>
                <Row className="align-items-center">
                    <Col md={9}>
                        <FloatingLabel controlId="floatingName" label="Nombre Público">
                            <Form.Control
                                type="text"
                                placeholder="Nombre"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="pconfig-input-glass"
                            />
                        </FloatingLabel>
                    </Col>
                    <Col md={3} className="mt-3 mt-md-0">
                        <Button type="submit" className="w-100 pconfig-btn-outline">
                            Guardar
                        </Button>
                    </Col>
                </Row>
            </Form>

            <Modal show={showModal} onHide={handleClose} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Confirmar cambios</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <p>Por favor, ingresa tu contraseña para confirmar el cambio de nombre.</p>
                    <FloatingLabel controlId="floatingPassword" label="Contraseña">
                        <Form.Control
                            type="password"
                            placeholder="Contraseña"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                setPasswordError("");
                            }}
                            isInvalid={!!passwordError}
                        />
                        <Form.Control.Feedback type="invalid">
                            {passwordError}
                        </Form.Control.Feedback>
                    </FloatingLabel>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Cancelar
                    </Button>
                    <Button variant="primary" onClick={onSaveName}>
                        Confirmar y Enviar
                    </Button>
                </Modal.Footer>
            </Modal>

        </div>
    );
}