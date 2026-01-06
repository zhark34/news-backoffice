import { Form, Button, Modal, FloatingLabel } from 'react-bootstrap';
import { FaSave, } from 'react-icons/fa';
import { useState } from 'react';
import { UpdateBioValidations } from '../utils/validations/UpdateBioValidations';
import { updateBio } from '../services/BioUpdate';
import { HandleUpdateNameResponse } from '../utils/handle_response/UpdateHandleResponse';

export default function UpdateBioComponent () {

    const [bio, setBio] = useState(localStorage.getItem('bio'));
    const [password, setPassword] = useState("");
    const [passwordError, setPasswordError] = useState("");
    
    const [showModal, setShowModal] = useState(false);

    const handleClose = () => {
        setShowModal(false);
        setPassword("");
        setPasswordError("");
    };

    const handleInitialSubmit = async (e) => {
        e.preventDefault();
        setPasswordError("");

        try {
            UpdateBioValidations({bio});
            setShowModal(true);
        } catch (error) {
            console.error("Error en el nombre:", error);
        }
    };

    const onSaveBio = async () => {

        if (!password) {
            setPasswordError("Debes ingresar tu contraseña para guardar los cambios.");
            return;
        }

        try{

            const response = await updateBio(bio, password);

            await HandleUpdateNameResponse(response);

            handleClose();

        } catch(error){
            await HandleUpdateNameResponse(error);
        }
        
    };

    

    return(

        <div>
            <div className="pconfig-section-label">Acerca de ti</div>
            <Form onSubmit={handleInitialSubmit}>
                <Form.Group className="mb-3">
                    <Form.Label className="pconfig-label-helper">BIOGRAFÍA / DESCRIPCIÓN</Form.Label>
                    <Form.Control
                        as="textarea"
                        rows={5}
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        className="pconfig-input-glass mb-4"
                        placeholder="Cuéntanos un poco sobre quién eres..."
                    />
                    <div className="d-flex justify-content-end">
                        <Button type="submit" className="pconfig-btn-save">
                            <FaSave className="me-2"/> Guardar Cambios
                        </Button>
                    </div>
                </Form.Group>
            </Form>

            <Modal show={showModal} onHide={handleClose} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Confirmar cambios</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <p>Por favor, ingresa tu contraseña para confirmar el cambio de biografía.</p>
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
                    <Button variant="primary" onClick={onSaveBio}>
                        Confirmar y Enviar
                    </Button>
                </Modal.Footer>
            </Modal>

        </div>

    )

}