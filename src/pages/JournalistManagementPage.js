import { useState, useEffect } from 'react';
import { Container, Card, Table, Button, Badge, Modal } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faTrash, faKey, faUserEdit } from '@fortawesome/free-solid-svg-icons';

import { getJournalistListService } from '../services/JournalistList';
import { deleteJournalistService } from '../services/JournalistDelete';
import { recoveryPasswordService } from '../services/RecoveryPassword';
import '../styles/ModernForm.css';

export default function JournalistManagementPage() {
    const navigate = useNavigate();
    const [journalists, setJournalists] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const fetchJournalists = async () => {
        try {
            const data = await getJournalistListService();
            const list = Array.isArray(data) ? data : (data.journalists || data.users || []);
            setJournalists(list);
        } catch (error) {
            console.error(error);
            toast.error("Error al cargar la lista de periodistas");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJournalists();
    }, []);

    const handleResetPassword = async (email) => {
        if (!window.confirm(`¿Enviar correo de recuperación a ${email}?`)) return;

        const toastId = toast.loading("Enviando correo...");
        try {
            await recoveryPasswordService(email);
            toast.success("Correo de recuperación enviado", { id: toastId });
        } catch (error) {
            console.error(error);
            toast.error("Error al enviar el correo", { id: toastId });
        }
    };

    const handleDeleteClick = (user) => {
        setSelectedUser(user);
        setShowDeleteModal(true);
    };

    const confirmDelete = async () => {
        if (!selectedUser) return;

        const toastId = toast.loading("Eliminando usuario...");
        try {
            await deleteJournalistService(selectedUser.id || selectedUser._id);
            toast.success("Usuario eliminado correctamente", { id: toastId });
            setJournalists(journalists.filter(j => (j.id || j._id) !== (selectedUser.id || selectedUser._id)));
            setShowDeleteModal(false);
        } catch (error) {
            console.error(error);
            toast.error("Error al eliminar el usuario", { id: toastId });
        }
    };

    const filteredJournalists = journalists.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Pagination logic
    const totalPages = Math.ceil(filteredJournalists.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedJournalists = filteredJournalists.slice(startIndex, endIndex);

    // Reset to page 1 when search changes
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm]);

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
                    <h2 className="page-title mb-1">Gestión de Periodistas</h2>
                    <p className="page-subtitle mb-0">Administra los usuarios del sistema</p>
                </div>
            </div>

            <Card className="modern-card p-4 mb-4 border-0 shadow-sm">
                <input
                    type="text"
                    placeholder="Buscar por nombre o email..."
                    className="modern-input"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </Card>

            <Card className="modern-card p-0 overflow-hidden">
                <div className="table-responsive">
                    <Table hover className="align-middle mb-0">
                        <thead className="bg-light">
                            <tr>
                                <th className="border-0 p-4 text-muted fw-bold">Usuario</th>
                                <th className="border-0 p-4 text-muted fw-bold">Rol</th>
                                <th className="border-0 p-4 text-muted fw-bold text-end">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="3" className="text-center p-5">
                                        <div className="spinner-border text-primary" role="status">
                                            <span className="visually-hidden">Cargando...</span>
                                        </div>
                                    </td>
                                </tr>
                            ) : paginatedJournalists.length === 0 ? (
                                <tr>
                                    <td colSpan="3" className="text-center p-5 text-muted">
                                        No se encontraron resultados
                                    </td>
                                </tr>
                            ) : (
                                paginatedJournalists.map((user) => (
                                    <tr key={user.id || user._id}>
                                        <td className="p-4 border-bottom">
                                            <div className="fw-bold text-dark">{user.name}</div>
                                            <div className="text-muted small">{user.email}</div>
                                        </td>
                                        <td className="p-4 border-bottom">
                                            <Badge
                                                bg={user.role === 'admin' ? 'primary' : 'info'}
                                                className="px-3 py-2 fw-normal"
                                            >
                                                {user.role === 'admin' ? 'Administrador' : user.role === 'editor' ? 'Editor' : 'Periodista'}
                                            </Badge>
                                        </td>
                                        <td className="p-4 border-bottom text-end">
                                            <Button
                                                variant="light"
                                                size="sm"
                                                className="me-2 text-primary"
                                                title="Restablecer Contraseña"
                                                onClick={() => handleResetPassword(user.email)}
                                            >
                                                <FontAwesomeIcon icon={faKey} />
                                            </Button>
                                            <Button
                                                variant="light"
                                                size="sm"
                                                className="text-danger"
                                                title="Eliminar Usuario"
                                                onClick={() => handleDeleteClick(user)}
                                            >
                                                <FontAwesomeIcon icon={faTrash} />
                                            </Button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </Table>
                </div>
            </Card>

            {/* Delete Confirmation Modal */}
            <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)} centered>
                <Modal.Header border="0">
                    <Modal.Title className="fw-bold text-danger">Eliminar Usuario</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    ¿Estás seguro que deseas eliminar a <strong>{selectedUser?.name}</strong>? Esta acción no se puede deshacer.
                </Modal.Body>
                <Modal.Footer className="border-0">
                    <Button variant="light" onClick={() => setShowDeleteModal(false)}>
                        Cancelar
                    </Button>
                    <Button variant="danger" onClick={confirmDelete}>
                        Eliminar
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* Pagination */}
            {filteredJournalists.length > itemsPerPage && (
                <div className="d-flex justify-content-between align-items-center mt-4">
                    <div className="text-muted">
                        Mostrando {startIndex + 1}-{Math.min(endIndex, filteredJournalists.length)} de {filteredJournalists.length} resultados
                    </div>
                    <div className="d-flex gap-2">
                        <Button
                            variant="light"
                            size="sm"
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage(currentPage - 1)}
                        >
                            Anterior
                        </Button>
                        <div className="d-flex align-items-center px-3">
                            Página {currentPage} de {totalPages}
                        </div>
                        <Button
                            variant="light"
                            size="sm"
                            disabled={currentPage === totalPages}
                            onClick={() => setCurrentPage(currentPage + 1)}
                        >
                            Siguiente
                        </Button>
                    </div>
                </div>
            )}
        </Container>
    );
}
