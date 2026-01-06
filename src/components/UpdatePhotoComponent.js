import { FaCamera } from 'react-icons/fa';
import { Image, Spinner, Button, Form, FloatingLabel, Modal } from 'react-bootstrap';
import { useState, useRef } from 'react';
import { updatePhoto } from '../services/UpdatePhoto';
import { HandleUpdateNameResponse } from '../utils/handle_response/UpdateHandleResponse';

export default function UpdatePhotoComponent() {

    const [loading, setLoading] = useState(false);
    const [photoPreview, setPhotoPreview] = useState(localStorage.getItem('photo'));
    const [photoFile, setPhotoFile] = useState(null);
    
    const [password, setPassword] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const [showModal, setShowModal] = useState(false);

    const fileInputRef = useRef(null);

    const handleInitialSubmit = () => {
        setPasswordError(""); 
        setShowModal(true);
    };

    const handleClose = () => {
        setShowModal(false);
        setPassword("");
        setPasswordError("");
    };

    const handleFileClick = () => fileInputRef.current.click();

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setPhotoFile(file);
            setPhotoPreview(URL.createObjectURL(file));
        }
    };

    const onSavePhoto = async () => {
        
        if (!password) {
            setPasswordError("Debes ingresar tu contraseña para guardar los cambios.");
            return;
        }

        setLoading(true);

        try {
            
            const response = await updatePhoto(photoFile, password)
            
            await HandleUpdateNameResponse(response);

            localStorage.setItem("photo", response.journalist)

            handleClose();

            window.location.reload();

        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="pconfig-avatar-container">
            <div
                onClick={handleFileClick}
                className="pconfig-photo-trigger"
                style={{ cursor: 'pointer' }}
            >
                <Image
                    src={photoPreview}
                    roundedCircle
                    thumbnail
                    className="pconfig-avatar-img"
                />
                <div className="pconfig-camera-icon">
                    <FaCamera className="me-1" /> Cambiar foto
                </div>
            </div>

            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                style={{ display: 'none' }}
                accept="image/*"
            />

            {photoFile && (
                <div className="d-grid mt-3 px-3">
                    <Button 
                        variant="light" 
                        size="sm" 
                        onClick={handleInitialSubmit}
                        disabled={loading} 
                        className="fw-bold"
                    >
                        Confirmar cambio
                    </Button>
                </div>
            )}

            <Modal show={showModal} onHide={handleClose} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Confirmar cambios</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <p>Por favor, ingresa tu contraseña para confirmar el <strong>cambio de foto de perfil</strong>.</p>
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
                    <Button variant="primary" onClick={onSavePhoto} disabled={loading}>
                        {loading ? <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true"/> : 'Confirmar y Enviar'}
                    </Button>
                </Modal.Footer>
            </Modal>

        </div>
    );
}