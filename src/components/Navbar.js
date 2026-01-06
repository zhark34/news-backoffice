import { Nav, Accordion, Image, Button } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faSignOutAlt,
    faUserEdit,
    faLock,
    faUser
} from '@fortawesome/free-solid-svg-icons';

import { logoutService } from '../services/Logout'

import { useNavigate } from "react-router-dom";

import toast from 'react-hot-toast';

import '../styles/SidebarAdmin.css';

import NavbarAdmin from '../context/navbar_roles/NavbarAdmin';

const SidebarAdmin = () => {

    const navigate = useNavigate();

    const userName = localStorage.getItem('name');

    const userImage = localStorage.getItem('photo');

    const handleLogout = async () => {
        try {
            await logoutService();
        } catch (error) {
            console.error(error);
        } finally {
            localStorage.setItem('id', "");
            localStorage.setItem('name', "");
            localStorage.setItem('photo', "");
            localStorage.setItem('role', "");
            localStorage.setItem('token', "");

            toast.success("Sesión cerrada con éxito", {
                duration: 2000,
            });

            setTimeout(() => {
                navigate('/');
            }, 1000);
        }
    }

    return (
        <div className="sidebar-container d-flex flex-column">

            <div className="sidebar-header mb-4 px-3 pt-4">
                <a href="/auth" className="text-white text-decoration-none">
                    <small className="text-uppercase text-white-50 fw-semibold ls-2">BackOffice</small>
                    <h3 className="fw-bold mb-0 text-white">DIARIO</h3>
                </a>
            </div>

            <div className="flex-grow-1 overflow-auto custom-scrollbar">
                <NavbarAdmin />
            </div>

            <div className="sidebar-footer mt-auto p-3">
                <Accordion flush className="custom-accordion user-accordion">
                    <Accordion.Item eventKey="profile">
                        <Accordion.Header className="user-header">
                            <div className="d-flex align-items-center gap-2">
                                {userImage ? <Image
                                    src={userImage}
                                    roundedCircle
                                    className="user-avatar"
                                /> : <FontAwesomeIcon icon={faUser} className="sidebar-icon" />}
                                <div className="user-info text-truncate">
                                    <span className="d-block fw-bold lh-1 text-white">{userName}</span>
                                    <small className="text-white-50" style={{ fontSize: '0.75rem' }}>Configuración</small>
                                </div>
                            </div>
                        </Accordion.Header>
                        <Accordion.Body className="pt-2 pb-0">
                            <Nav className="flex-column gap-1">
                                <Nav.Link as={NavLink} to="/auth/profile/config" className="sidebar-link small-link">
                                    <FontAwesomeIcon icon={faUserEdit} className="sub-icon" /> Perfil
                                </Nav.Link>
                                <Nav.Link as={NavLink} to="/auth/profile/security" className="sidebar-link small-link">
                                    <FontAwesomeIcon icon={faLock} className="sub-icon" /> Seguridad
                                </Nav.Link>
                                <Button onClick={handleLogout} className='btn-danger'><FontAwesomeIcon icon={faSignOutAlt} className="sub-icon" /> Cerrar Sesión</Button>
                            </Nav>
                        </Accordion.Body>
                    </Accordion.Item>
                </Accordion>
            </div>

        </div>
    );
};

export default SidebarAdmin;