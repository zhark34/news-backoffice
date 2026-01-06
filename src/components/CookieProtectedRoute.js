import { useEffect, useState, useRef } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { Spinner, Container } from 'react-bootstrap';
import { verifySession } from '../services/ValidateToken';

const CookieProtectedRoute = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const isMounted = useRef(false);

    useEffect(() => {
        if (isMounted.current) return;
        isMounted.current = true;

        const validate = async () => {
            try {
                const session = await verifySession();

                if (!session?.journalist?.id) {
                    throw new Error('Sesión inválida');
                }

                localStorage.setItem('id', session.journalist.id);
                localStorage.setItem('name', session.journalist.name);
                localStorage.setItem('photo', session.journalist.photo);
                localStorage.setItem('role', session.journalist.role);
                localStorage.setItem('bio', session.journalist.bio);
                localStorage.setItem('email', session.journalist.email);

                setIsAuthenticated(true);

            } catch (error) {
                console.error('Sesión inválida o expirada', error);
                localStorage.setItem('id', "");
                localStorage.setItem('name', "");
                localStorage.setItem('photo', "");
                localStorage.setItem('role', "");
                setIsAuthenticated(false);
            } finally {
                setIsLoading(false);
            }
        };

        validate();
    }, []);

    if (isLoading) {
        return (
            <Container className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
                <Spinner animation="border" variant="primary" />
            </Container>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
};

export default CookieProtectedRoute;
