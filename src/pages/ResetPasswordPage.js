import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { resetPasswordService } from '../services/ResetPassword';
import '../styles/LoginPage.css';

export default function ResetPasswordPage() {
    const { token } = useParams();
    const navigate = useNavigate();

    const [passwords, setPasswords] = useState({
        password: '',
        confirmPassword: ''
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setPasswords({
            ...passwords,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (passwords.password !== passwords.confirmPassword) {
            toast.error("Las contraseñas no coinciden");
            return;
        }

        if (passwords.password.length < 8) {
            toast.error("La contraseña debe tener al menos 8 caracteres");
            return;
        }

        setLoading(true);

        try {
            await resetPasswordService(token, passwords.password);
            toast.success("Contraseña actualizada correctamente");
            // Redirect to login after short delay to let user see success message
            setTimeout(() => {
                navigate('/');
            }, 2000);
        } catch (error) {
            console.error(error);
            toast.error(error.message || "Error al restablecer la contraseña");
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <h1 className="login-title">Restablecer Contraseña</h1>
                    <p className="login-subtitle">Ingresa tu nueva contraseña</p>
                </div>

                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="form-group-custom">
                        <label className="form-label" htmlFor="password">
                            Nueva Contraseña
                        </label>
                        <input
                            id="password"
                            type="password"
                            name="password"
                            className="form-control-custom"
                            placeholder="Mínimo 8 caracteres"
                            value={passwords.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group-custom">
                        <label className="form-label" htmlFor="confirmPassword">
                            Confirmar Contraseña
                        </label>
                        <input
                            id="confirmPassword"
                            type="password"
                            name="confirmPassword"
                            className="form-control-custom"
                            placeholder="Repite la contraseña"
                            value={passwords.confirmPassword}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <div className="spinner-custom"></div>
                                Actualizando...
                            </>
                        ) : (
                            "Cambiar Contraseña"
                        )}
                    </button>

                    <div className="text-center mt-4">
                        <Link to="/" className="text-decoration-none small text-muted">
                            Cancelar y volver al inicio
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}
