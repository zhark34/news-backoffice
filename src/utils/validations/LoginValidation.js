import toast from 'react-hot-toast';

export async function LoginValidations(data) {

    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;

    const messages = {}

    if (!data?.email || data.email.trim() === "") {
        messages.email = "Ingrese un email";
    } else if (!emailRegex.test(data.email)) {
        messages.email = "El formato del email es inválido (ej: usuario@dominio.com)";
    }

    if (!data?.password || data.password.trim() === "") {
        messages.password = "Ingrese una contraseña";
    }

    const errorList = Object.values(messages);

    if (errorList.length > 0) {

        Object.values(messages).forEach(errorMessage => {
        toast.error(errorMessage, {
                style: {
                    border: '1px solid #ff4b4b',
                    padding: '16px',
                    color: '#333',
                },
                iconTheme: {
                    primary: '#ff4b4b',
                    secondary: '#FFFAEE',
                },
            });
        });

        return false;
    }

    return true;

}