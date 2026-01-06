import { useState } from 'react';
import { Card, Form, Button, Container, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { createJournalistService } from '../services/JournalistCreate';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserPlus, faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import '../styles/ModernForm.css';

export default function JournalistCreatePage() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        role: '' // Default empty to force selection
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        if (!formData.role) {
            toast.error("Debes seleccionar un rol");
            setLoading(false);
            return;
        }

        try {
            await createJournalistService(formData);
            toast.success("Periodista creado correctamente");
            // Optional: clear form or redirect. Let's redirect back to list or stay.
            // For now, let's clear the form to allow creating another one.
            setFormData({
                name: '',
                email: '',
                role: ''
            });
        } catch (error) {
            console.error(error);
            toast.error(error.message || "Error al crear el periodista");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container fluid className="p-4">
            <div className="d-flex align-items-center mb-5">
                <Button
                    variant="link"
                    className="text-muted p-0 me-3 btn-icon"
                    onClick={() => navigate(-1)}
                    style={{ fontSize: '1.5rem' }}
                >
                    <FontAwesomeIcon icon={faArrowLeft} />
                </Button>
                <div>
                    <h2 className="page-title mb-1">Crear Periodista</h2>
                    <p className="page-subtitle mb-0">Registra un nuevo usuario en el sistema</p>
                </div>
            </div>

            <Row className="justify-content-center">
                <Col md={8} lg={6} xl={5}>
                    <Card className="modern-card">
                        <Form onSubmit={handleSubmit}>
                            <Form.Group className="mb-4" controlId="name">
                                <Form.Label className="modern-label">Nombre Completo</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="name"
                                    placeholder="Ej: Juan Pérez"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="modern-input"
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-4" controlId="email">
                                <Form.Label className="modern-label">Correo Electrónico</Form.Label>
                                <Form.Control
                                    type="email"
                                    name="email"
                                    placeholder="nombre@ejemplo.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="modern-input"
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-5" controlId="role">
                                <Form.Label className="modern-label">Rol</Form.Label>
                                <Form.Select
                                    name="role"
                                    value={formData.role}
                                    onChange={handleChange}
                                    className="modern-select"
                                >
                                    <option value="" disabled>Seleccione un rol</option>
                                    <option value="journalist">Periodista</option>
                                    <option value="editor">Editor</option>
                                    <option value="admin">Administrador</option>
                                </Form.Select>
                            </Form.Group>

                            <div className="d-grid">
                                <button
                                    type="submit"
                                    className="modern-button"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                                            Creando...
                                        </>
                                    ) : (
                                        <>
                                            <FontAwesomeIcon icon={faUserPlus} />
                                            Crear Usuario
                                        </>
                                    )}
                                </button>
                            </div>
                        </Form>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}
