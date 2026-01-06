import { Container, Row, Col } from 'react-bootstrap';
import { useState, useEffect } from 'react';
import '../styles/ProfileConfig.css';
import '../styles/ProfileConfigResponsive.css';
import CategoryDropdown from '../components/MultiSelect';
import SocialNetworks from '../components/SocialNetworks';
import UpdateNameComponent from '../components/UpdateNameComponent';
import UpdateBioComponent from '../components/UpdateBioComponent'
import UpdatePhotoComponent from '../components/UpdatePhotoComponent';
import { getNetworkIcon } from '../utils/NeworkIcons';
import { useSocialNetworks } from '../context/Social_Networks/UseSocialNetworks';
import { getJournalistCategories } from '../services/JournalistCategoriesGet';

export default function ProfileConfig() {

    const bio = localStorage.getItem('bio');

    const name = localStorage.getItem('name');

    const userId = localStorage.getItem('id')

    const { socialList } = useSocialNetworks(userId);

    const [assignedCategories, setAssignedCategories] = useState([]);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                if (userId) {
                    const categories = await getJournalistCategories(userId);
                    setAssignedCategories(categories || []);
                }
            } catch (error) {
                console.error('Error al cargar categorías:', error);
            }
        };
        fetchCategories();
    }, [userId]);

    return (
        <div className="pconfig-wrapper overflow-auto" >
            <Container>
                <div className="mb-5">
                    <h2 className="pconfig-header-title">Ajustes de Cuenta</h2>
                    <p className="pconfig-header-subtitle">Gestiona tu identidad pública y preferencias.</p>
                </div>

                <Row className="g-4" >
                    <Col lg={4}>
                        <div className="pconfig-card-identity">

                            <div className="pconfig-banner-top"></div>

                            <div className="p-4 pt-0">

                                <UpdatePhotoComponent />

                                <div className="text-center mt-4 mb-3">
                                    <h4 className="fw-bold mb-1">{name}</h4>
                                    <p className="small text-white text-opacity-75 text-truncate px-3">
                                        {bio}
                                    </p>
                                    <h2>Categorias</h2>
                                    <div className="pconfig-category-list">
                                        {assignedCategories.length > 0 ? (
                                            assignedCategories.map((cat) => (
                                                <span key={cat.category_id} className="pconfig-category-badge">
                                                    {cat.category}
                                                </span>
                                            ))
                                        ) : (
                                            <p className="small text-white text-opacity-50">Sin categorías asignadas</p>
                                        )}
                                    </div>
                                    <h2>Redes Sociales</h2>
                                    <ul className="list-unstyled d-flex gap-3 justify-content-center m-0 p-0">
                                        {socialList.map((item) => (
                                            <li key={item.id}>
                                                <a
                                                    href={item.link_social_network}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-white fs-4 text-decoration-none d-flex align-items-center justify-content-center"
                                                    style={{
                                                        width: '40px',
                                                        height: '40px',
                                                        borderRadius: '50%',
                                                        backgroundColor: 'rgba(255,255,255,0.1)',
                                                        transition: 'all 0.3s ease'
                                                    }}
                                                    onMouseEnter={(e) => {
                                                        e.currentTarget.style.backgroundColor = 'var(--bs-primary)';
                                                        e.currentTarget.style.transform = 'scale(1.1)';
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
                                                        e.currentTarget.style.transform = 'scale(1)';
                                                    }}
                                                >
                                                    {getNetworkIcon(item.social_network)}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>


                            </div>
                        </div>
                    </Col>

                    <Col lg={8}>
                        <div className="pconfig-card-form">

                            <UpdateNameComponent />

                            <div className="pconfig-divider"></div>

                            <UpdateBioComponent />

                            <div className="pconfig-divider"></div>

                            <div className="pconfig-section-label">Categorias</div>

                            <CategoryDropdown />

                            <div className="pconfig-divider"></div>

                            <div className="pconfig-section-label">Redes Sociales</div>

                            <SocialNetworks />

                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}