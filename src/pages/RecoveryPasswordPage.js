import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { recoveryPasswordService } from '../services/RecoveryPassword';
import '../styles/LoginPage.css';

export default function RecoveryPasswordPage() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await recoveryPasswordService(email);
            setSubmitted(true);
            toast.success("Instrucciones enviadas a tu correo");
        } catch (error) {
            console.error(error);
            toast.error(error.message || "Error al enviar la solicitud. Intenta nuevamente.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <h1 className="login-title">Recuperar Contraseña</h1>
                    <p className="login-subtitle">
                        {!submitted
                            ? "Ingresa tu correo electrónico para recibir instrucciones"
                            : "Correo enviado correctamente"}
                    </p>
                </div>

                {!submitted ? (
                    <form className="login-form" onSubmit={handleSubmit}>
                        <div className="form-group-custom">
                            <label className="form-label" htmlFor="email">
                                Correo Electrónico
                            </label>
                            <input
                                id="email"
                                type="email"
                                className="form-control-custom"
                                placeholder="nombre@ejemplo.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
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
                                    Enviando...
                                </>
                            ) : (
                                "Enviar Instrucciones"
                            )}
                        </button>
                    </form>
                ) : (
                    <div className="text-center mt-4">
                        <div className="mb-4 text-success" style={{ fontSize: '3rem' }}>
                            ✓
                        </div>
                        <p className="text-muted mb-4">
                            Si el correo existe en nuestra base de datos, recibirás un enlace para restablecer tu contraseña.
                        </p>
                    </div>
                )}

                <div className="text-center mt-4">
                    <Link to="/" className="text-decoration-none small text-muted">
                        &larr; Volver al inicio de sesión
                    </Link>
                </div>
            </div>
        </div>
    );
}
