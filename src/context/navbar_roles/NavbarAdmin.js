import {
    faUsers,
    faUserShield,
    faTags,
    faNewspaper,
    faChartLine,
    faPlus,
    faList,
    faCheckDouble,
    faTrash
} from '@fortawesome/free-solid-svg-icons';

import { Nav, Accordion } from 'react-bootstrap';

import { NavLink } from 'react-router-dom';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

export default function NavbarAdmin() {
    return (
        <Accordion flush className="custom-accordion">
            <Accordion.Item eventKey="0">
                <Accordion.Header>
                    <FontAwesomeIcon icon={faUsers} className="sidebar-icon" />
                    Periodistas
                </Accordion.Header>
                <Accordion.Body>
                    <Nav className="flex-column">
                        <Nav.Link as={NavLink} to="/periodistas/crear" className="sidebar-link">
                            <FontAwesomeIcon icon={faPlus} className="sub-icon" /> Crear Nuevo
                        </Nav.Link>
                        <Nav.Link as={NavLink} to="/periodistas/gestion" className="sidebar-link">
                            <FontAwesomeIcon icon={faList} className="sub-icon" /> Gestionar
                        </Nav.Link>
                    </Nav>
                </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="1">
                <Accordion.Header>
                    <FontAwesomeIcon icon={faUserShield} className="sidebar-icon" />
                    Roles
                </Accordion.Header>
                <Accordion.Body>
                    <Nav className="flex-column">
                        <Nav.Link as={NavLink} to="/roles/asignar" className="sidebar-link">
                            <FontAwesomeIcon icon={faPlus} className="sub-icon" /> Asignar
                        </Nav.Link>
                        <Nav.Link as={NavLink} to="/roles/quitar" className="sidebar-link">
                            <FontAwesomeIcon icon={faTrash} className="sub-icon" /> Quitar
                        </Nav.Link>
                    </Nav>
                </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="2">
                <Accordion.Header>
                    <FontAwesomeIcon icon={faTags} className="sidebar-icon" />
                    Categorías
                </Accordion.Header>
                <Accordion.Body>
                    <Nav className="flex-column">
                        <Nav.Link as={NavLink} to="/categorias/crear" className="sidebar-link">
                            <FontAwesomeIcon icon={faPlus} className="sub-icon" /> Nueva Categoría
                        </Nav.Link>
                        <Nav.Link as={NavLink} to="/categorias/editar" className="sidebar-link">
                            <FontAwesomeIcon icon={faList} className="sub-icon" /> Editar
                        </Nav.Link>
                        <Nav.Link as={NavLink} to="/categorias/eliminar" className="sidebar-link">
                            <FontAwesomeIcon icon={faTrash} className="sub-icon" /> Eliminar
                        </Nav.Link>
                    </Nav>
                </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="3">
                <Accordion.Header>
                    <FontAwesomeIcon icon={faNewspaper} className="sidebar-icon" />
                    Noticias
                </Accordion.Header>
                <Accordion.Body>
                    <Nav className="flex-column">
                        <Nav.Link as={NavLink} to="/noticias/crear" className="sidebar-link">
                            <FontAwesomeIcon icon={faPlus} className="sub-icon" /> Crear Noticia
                        </Nav.Link>
                        <Nav.Link as={NavLink} to="/noticias/aprobar" className="sidebar-link">
                            <FontAwesomeIcon icon={faCheckDouble} className="sub-icon" /> Aprobar
                        </Nav.Link>
                        <Nav.Link as={NavLink} to="/noticias/editar" className="sidebar-link">
                            <FontAwesomeIcon icon={faList} className="sub-icon" /> Editar
                        </Nav.Link>
                        <Nav.Link as={NavLink} to="/noticias/eliminar" className="sidebar-link">
                            <FontAwesomeIcon icon={faTrash} className="sub-icon" /> Eliminar
                        </Nav.Link>
                    </Nav>
                </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="4">
                <Accordion.Header>
                    <FontAwesomeIcon icon={faChartLine} className="sidebar-icon" />
                    Métricas
                </Accordion.Header>
                <Accordion.Body>
                    <Nav className="flex-column">
                        <Nav.Link as={NavLink} to="/metricas/noticias" className="sidebar-link">
                            Rendimiento
                        </Nav.Link>
                        <Nav.Link as={NavLink} to="/metricas/periodistas" className="sidebar-link">
                            Ranking Periodistas
                        </Nav.Link>
                    </Nav>
                </Accordion.Body>
            </Accordion.Item>

        </Accordion>
    )
}