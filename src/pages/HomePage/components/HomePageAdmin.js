import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import {
    FaNewspaper,
    FaUserPlus,
    FaTags,
    FaChartLine,
    FaCheckCircle,
    FaExclamationCircle,
    FaUsers
} from 'react-icons/fa';

export default function HomePageAdmin() {
    return (
        <Container fluid className="p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold mb-1">Panel de Control</h2>
                    <p className="text-muted">Bienvenido al centro de administración de noticias.</p>
                </div>
                <Button variant="primary" as={Link} to="/noticias/crear">
                    <FaNewspaper className="me-2" />
                    Nueva Noticia (Global)
                </Button>
            </div>

            {/* KPI Cards */}
            <Row className="g-4 mb-5">
                <Col md={4}>
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Body className="d-flex align-items-center">
                            <div className="bg-warning bg-opacity-10 p-3 rounded-circle me-3">
                                <FaExclamationCircle className="text-warning h4 mb-0" />
                            </div>
                            <div>
                                <h6 className="text-muted mb-1">Noticias Pendientes</h6>
                                <h3 className="fw-bold mb-0">12</h3>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Body className="d-flex align-items-center">
                            <div className="bg-success bg-opacity-10 p-3 rounded-circle me-3">
                                <FaUsers className="text-success h4 mb-0" />
                            </div>
                            <div>
                                <h6 className="text-muted mb-1">Periodistas Activos</h6>
                                <h3 className="fw-bold mb-0">24</h3>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Body className="d-flex align-items-center">
                            <div className="bg-primary bg-opacity-10 p-3 rounded-circle me-3">
                                <FaChartLine className="text-primary h4 mb-0" />
                            </div>
                            <div>
                                <h6 className="text-muted mb-1">Lecturas Hoy</h6>
                                <h3 className="fw-bold mb-0">1.2k</h3>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row className="g-4">
                {/* Quick Actions */}
                <Col lg={8}>
                    <Card className="border-0 shadow-sm">
                        <Card.Header className="bg-white border-0 py-3">
                            <h5 className="fw-bold mb-0">Accesos Rápidos</h5>
                        </Card.Header>
                        <Card.Body>
                            <Row className="g-3">
                                <Col sm={6} md={3}>
                                    <Button
                                        variant="outline-primary"
                                        className="w-100 h-100 py-4 d-flex flex-column align-items-center gap-2 border-2"
                                        as={Link}
                                        to="/noticias/aprobar"
                                    >
                                        <FaCheckCircle size={24} />
                                        <span>Aprobar Noticias</span>
                                    </Button>
                                </Col>
                                <Col sm={6} md={3}>
                                    <Button
                                        variant="outline-success"
                                        className="w-100 h-100 py-4 d-flex flex-column align-items-center gap-2 border-2"
                                        as={Link}
                                        to="/periodistas/crear"
                                    >
                                        <FaUserPlus size={24} />
                                        <span>Crear Periodista</span>
                                    </Button>
                                </Col>
                                <Col sm={6} md={3}>
                                    <Button
                                        variant="outline-info"
                                        className="w-100 h-100 py-4 d-flex flex-column align-items-center gap-2 border-2"
                                        as={Link}
                                        to="/categorias/crear"
                                    >
                                        <FaTags size={24} />
                                        <span>Nueva Categoría</span>
                                    </Button>
                                </Col>
                                <Col sm={6} md={3}>
                                    <Button
                                        variant="outline-dark"
                                        className="w-100 h-100 py-4 d-flex flex-column align-items-center gap-2 border-2"
                                        as={Link}
                                        to="/metricas/noticias"
                                    >
                                        <FaChartLine size={24} />
                                        <span>Ver Reportes</span>
                                    </Button>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>
                </Col>

                {/* Recent Activity / Pending List */}
                <Col lg={4}>
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Header className="bg-white border-0 py-3 d-flex justify-content-between align-items-center">
                            <h5 className="fw-bold mb-0">Por Revisar</h5>
                            <Badge bg="danger" pill>3 Urgentes</Badge>
                        </Card.Header>
                        <Card.Body className="p-0">
                            <div className="list-group list-group-flush">
                                {/* Mock Item 1 */}
                                <div className="list-group-item px-3 py-3 border-0 border-bottom">
                                    <div className="d-flex justify-content-between align-items-start mb-1">
                                        <h6 className="mb-0 text-truncate" style={{ maxWidth: '70%' }}>Escándalo en la política local</h6>
                                        <small className="text-muted">Hace 10m</small>
                                    </div>
                                    <small className="text-muted d-block mb-2">Por: Juan Pérez</small>
                                    <Link to="/noticias/aprobar" className="btn btn-sm btn-light text-primary w-100 text-start">
                                        Revisar ahora &rarr;
                                    </Link>
                                </div>
                                {/* Mock Item 2 */}
                                <div className="list-group-item px-3 py-3 border-0 border-bottom">
                                    <div className="d-flex justify-content-between align-items-start mb-1">
                                        <h6 className="mb-0 text-truncate" style={{ maxWidth: '70%' }}>Nuevas medidas económicas</h6>
                                        <small className="text-muted">Hace 45m</small>
                                    </div>
                                    <small className="text-muted d-block mb-2">Por: María González</small>
                                    <Link to="/noticias/aprobar" className="btn btn-sm btn-light text-primary w-100 text-start">
                                        Revisar ahora &rarr;
                                    </Link>
                                </div>
                                {/* Mock Item 3 */}
                                <div className="list-group-item px-3 py-3 border-0">
                                    <div className="d-flex justify-content-between align-items-start mb-1">
                                        <h6 className="mb-0 text-truncate" style={{ maxWidth: '70%' }}>Resultados deportivos del domingo</h6>
                                        <small className="text-muted">Hace 1h</small>
                                    </div>
                                    <small className="text-muted d-block mb-2">Por: Carlos Ruiz</small>
                                    <Link to="/noticias/aprobar" className="btn btn-sm btn-light text-primary w-100 text-start">
                                        Revisar ahora &rarr;
                                    </Link>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}