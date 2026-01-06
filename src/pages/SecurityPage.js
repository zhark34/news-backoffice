import { Container, Row, Col, Modal, Button } from 'react-bootstrap';
import { FaEnvelope, FaLock, FaDesktop, FaMobileAlt, FaShieldAlt, FaKey, FaTrash } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { getUserSessions } from '../services/SessionsGet';
import { deleteUserSession } from '../services/SessionsDelete';
import { updateUserEmail } from '../services/UserUpdateEmail';
import { updateUserPassword } from '../services/UserUpdatePassword';
import '../styles/SecurityPage.css';

export default function SecurityPage() {
    const [email, setEmail] = useState('');
    const [newEmail, setNewEmail] = useState('');

    // Password Update State
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    // Modal State for Email Update
    const [showEmailModal, setShowEmailModal] = useState(false);
    const [verificationPassword, setVerificationPassword] = useState('');

    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedEmail = localStorage.getItem('email');
        const userId = localStorage.getItem('id');

        if (storedEmail) setEmail(storedEmail);

        const fetchSessions = async () => {
            if (!userId) {
                setLoading(false);
                return;
            }

            try {
                const response = await getUserSessions(userId);
                if (response && response.session) {
                    console.log("Sessions data:", response.session); // Debugging
                    const sessionsList = Array.isArray(response.session) ? response.session : [];
                    const sortedSessions = sessionsList.sort((a, b) =>
                        new Date(b.createdAt) - new Date(a.createdAt)
                    );
                    setSessions(sortedSessions);
                }
            } catch (error) {
                console.error('Error fetching sessions:', error);
                toast.error('No se pudieron cargar las sesiones activas');
            } finally {
                setLoading(false);
            }
        };

        fetchSessions();
    }, []);

    const handleDeleteSession = async (sessionId) => {
        const originalSessions = [...sessions];
        setSessions(sessions.filter(s => s.id_token !== sessionId));

        toast.promise(
            deleteUserSession(sessionId),
            {
                loading: 'Cerrando sesión...',
                success: 'Sesión cerrada correctamente',
                error: (err) => {
                    setSessions(originalSessions); // Rollback
                    return 'Error al cerrar sesión';
                }
            }
        );
    };

    const handleUpdatePassword = async (e) => {
        e.preventDefault();
        if (newPassword !== confirmPassword) {
            toast.error('Las contraseñas nuevas no coinciden');
            return;
        }
        if (newPassword.length < 8) {
            toast.error('La contraseña nueva debe tener al menos 8 caracteres');
            return;
        }

        toast.promise(
            updateUserPassword(currentPassword, newPassword),
            {
                loading: 'Actualizando contraseña...',
                success: () => {
                    setCurrentPassword('');
                    setNewPassword('');
                    setConfirmPassword('');
                    return 'Contraseña actualizada correctamente';
                },
                error: (err) => err.message || 'Error al actualizar contraseña'
            }
        );
    };

    const initiateEmailUpdate = (e) => {
        e.preventDefault();
        if (!newEmail || !newEmail.includes('@')) {
            toast.error('Por favor ingresa un correo válido');
            return;
        }
        setShowEmailModal(true);
    };

    const confirmUpdateEmail = async () => {
        if (!verificationPassword) {
            toast.error('Debes ingresar tu contraseña para confirmar');
            return;
        }

        try {
            await updateUserEmail(newEmail, verificationPassword);
            toast.success('Correo actualizado correctamente. Por favor inicia sesión nuevamente.');
            localStorage.setItem('email', newEmail);
            setEmail(newEmail);
            setNewEmail('');
            setVerificationPassword('');
            setShowEmailModal(false);
        } catch (error) {
            toast.error(error.message || 'Error al actualizar correo');
        }
    };

    const getDeviceIcon = (userAgent) => {
        const lowerUA = userAgent.toLowerCase();
        if (lowerUA.includes('mobile') || lowerUA.includes('iphone') || lowerUA.includes('android')) {
            return <FaMobileAlt size={20} />;
        }
        return <FaDesktop size={20} />;
    };

    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return new Intl.DateTimeFormat('es-AR', {
            dateStyle: 'medium',
            timeStyle: 'short'
        }).format(date);
    };

    const getLocation = (session) => {
        const parts = [];
        if (session.location_city && session.location_city !== 'null') parts.push(session.location_city);
        if (session.location_region && session.location_region !== 'null') parts.push(session.location_region);
        if (session.location_country && session.location_country !== 'null') parts.push(session.location_country);

        return parts.length > 0 ? parts.join(', ') : 'Ubicación desconocida';
    };

    return (
        <div className="security-wrapper">
            <Container>
                <div className="mb-5">
                    <h2 className="security-header-title">Seguridad y Acceso</h2>
                    <p className="security-header-subtitle">Gestiona tus credenciales y sesiones activas para mantener tu cuenta segura.</p>
                </div>

                <Row className="g-4">
                    <Col lg={7}>
                        {/* Change Email Section */}
                        <div className="security-card mb-4">
                            <div className="security-section-title">
                                <FaEnvelope className="text-primary" />
                                <span>Cambiar Correo Electrónico</span>
                            </div>
                            <form onSubmit={initiateEmailUpdate}>
                                <div className="security-form-group">
                                    <label className="security-label">Correo Actual</label>
                                    <input
                                        type="email"
                                        className="security-input"
                                        value={email}
                                        disabled
                                    />
                                </div>
                                <div className="security-form-group">
                                    <label className="security-label">Nuevo Correo</label>
                                    <input
                                        type="email"
                                        className="security-input"
                                        placeholder="Ingresa tu nuevo correo"
                                        value={newEmail}
                                        onChange={(e) => setNewEmail(e.target.value)}
                                        required
                                    />
                                </div>
                                <button className="security-btn">Actualizar Correo</button>
                            </form>
                        </div>

                        {/* Change Password Section */}
                        <div className="security-card">
                            <div className="security-section-title">
                                <FaKey className="text-primary" />
                                <span>Cambiar Contraseña</span>
                            </div>
                            <form onSubmit={handleUpdatePassword}>
                                <div className="security-form-group">
                                    <label className="security-label">Contraseña Actual</label>
                                    <input
                                        type="password"
                                        className="security-input"
                                        placeholder="••••••••••••"
                                        value={currentPassword}
                                        onChange={(e) => setCurrentPassword(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="row">
                                    <div className="col-md-6">
                                        <div className="security-form-group">
                                            <label className="security-label">Nueva Contraseña</label>
                                            <input
                                                type="password"
                                                className="security-input"
                                                placeholder="Mínimo 8 caracteres"
                                                value={newPassword}
                                                onChange={(e) => setNewPassword(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="security-form-group">
                                            <label className="security-label">Confirmar Contraseña</label>
                                            <input
                                                type="password"
                                                className="security-input"
                                                placeholder="Repite la contraseña"
                                                value={confirmPassword}
                                                onChange={(e) => setConfirmPassword(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>
                                <button className="security-btn">Cambiar Contraseña</button>
                            </form>
                        </div>
                    </Col>

                    {/* Sessions Section */}
                    <Col lg={5}>
                        <div className="security-card h-100">
                            <div className="security-section-title">
                                <FaShieldAlt className="text-primary" />
                                <span>Sesiones Activas</span>
                            </div>

                            <p className="small text-muted mb-4">
                                Estas son las sesiones iniciadas en tu cuenta actualmente. Si no reconoces alguna, cierra sesión inmediatamente.
                            </p>

                            <div className="sessions-list">
                                {loading ? (
                                    <p className="text-center text-muted">Cargando sesiones...</p>
                                ) : sessions.length > 0 ? (
                                    sessions.map((session) => (
                                        <div key={session.id} className="session-item">
                                            <div className="d-flex align-items-center">
                                                <div className="session-icon">
                                                    {getDeviceIcon(session.user_agent)}
                                                </div>
                                                <div className="session-info">
                                                    <h4>{session.user_agent}</h4>
                                                    <p>{getLocation(session)} • {formatDate(session.createdAt)}</p>
                                                    {session.ip && <p className="small text-muted mb-0">IP: {session.ip}</p>}
                                                </div>
                                            </div>
                                            <button
                                                className="btn btn-outline-danger btn-sm border-0"
                                                onClick={() => handleDeleteSession(session.id_token)}
                                                title="Cerrar sesión"
                                            >
                                                <FaTrash />
                                            </button>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-center text-muted">No se encontraron sesiones activas.</p>
                                )}
                            </div>

                            <button className="btn btn-outline-danger w-100 mt-3 fw-bold py-2">
                                Cerrar todas las demás sesiones
                            </button>
                        </div>
                    </Col>
                </Row>

                {/* Confirm Email Update Modal */}
                <Modal show={showEmailModal} onHide={() => setShowEmailModal(false)} centered>
                    <Modal.Header closeButton className="border-0 pb-0">
                        <Modal.Title className="fw-bold text-dark">Confirmar Cambio de Correo</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <p className="text-muted mb-3">Para tu seguridad, por favor ingresa tu contraseña actual para confirmar el cambio de correo electrónico.</p>
                        <div className="security-form-group">
                            <label className="security-label">Contraseña</label>
                            <input
                                type="password"
                                className="security-input"
                                placeholder="Ingresa tu contraseña"
                                value={verificationPassword}
                                onChange={(e) => setVerificationPassword(e.target.value)}
                            />
                        </div>
                    </Modal.Body>
                    <Modal.Footer className="border-0 pt-0">
                        <Button variant="secondary" onClick={() => setShowEmailModal(false)}>
                            Cancelar
                        </Button>
                        <Button variant="primary" onClick={confirmUpdateEmail}>
                            Confirmar Cambio
                        </Button>
                    </Modal.Footer>
                </Modal>
            </Container>
        </div>
    );
}
