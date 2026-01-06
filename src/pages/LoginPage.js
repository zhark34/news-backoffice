import { useNavigate, Link } from "react-router-dom";
import { useState, useEffect } from 'react';
import { LoginValidations } from '../utils/validations/LoginValidation.js'
import { loginService } from '../services/Login.js';
import { HandleLoginResponse } from '../utils/handle_response/LoginHandleRespone.js';
import '../styles/LoginPage.css';

export default function LoginPage() {

    const navigate = useNavigate();

    useEffect(() => {
        const userId = localStorage.getItem('id');
        if (userId) {
            navigate("/auth", { replace: true });
        }
    }, [navigate]);

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        const isValid = await LoginValidations(formData);

        if (!isValid) return setLoading(false);

        try {

            const login = await loginService(formData);

            HandleLoginResponse(login);

            setLoading(false);

            navigate("/auth", { replace: true });

        } catch (error) {
            console.error(error);
            setLoading(false);
        }

    }

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <h1 className="login-title">Bienvenido</h1>
                    <p className="login-subtitle">Ingresa tus credenciales para continuar</p>
                </div>

                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="form-group-custom">
                        <label className="form-label" htmlFor="email">
                            Correo Electrónico
                        </label>
                        <input
                            id="email"
                            type="email"
                            name="email"
                            className="form-control-custom"
                            placeholder="nombre@ejemplo.com"
                            onChange={handleChange}
                            value={formData.email}
                            required
                        />
                    </div>

                    <div className="form-group-custom">
                        <label className="form-label" htmlFor="password">
                            Contraseña
                        </label>
                        <input
                            id="password"
                            type="password"
                            name="password"
                            className="form-control-custom"
                            placeholder="Ingresa tu contraseña"
                            onChange={handleChange}
                            value={formData.password}
                            required
                        />
                        <div className="d-flex justify-content-end mt-2">
                            <Link to="/olvide-mi-contraseña" className="text-decoration-none small text-muted">
                                ¿Olvidaste tu contraseña?
                            </Link>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <div className="spinner-custom"></div>
                                Cargando...
                            </>
                        ) : (
                            "Iniciar Sesión"
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}