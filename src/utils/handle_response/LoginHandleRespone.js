import toast from 'react-hot-toast';

export const HandleLoginResponse = (response) => {

    const msg = response.message?.message || response.message;

    const alertMap = {
        "Periodista autenticado con éxito": {
            type: "success",
            text: `¡Bienvenido, ${response.name}!`
        },
        "Contraseña incorrecta": {
            type: "error",
            text: "La contraseña ingresada es incorrecta."
        },
        "Email incorrecto": {
            type: "error",
            text: "El correo electrónico no es válido o no existe."
        },
    };

    const alertData = alertMap[msg];

    if (!alertData) {
        toast.error("Ocurrió un error inesperado.");
        return;
    }

    console.log(response)

    if (alertData.type === "success") {

        toast.success(alertData.text, {
            duration: 4000,
        });

        localStorage.setItem("id", response.id);
        localStorage.setItem("name", response.name);
        localStorage.setItem("role", response.role);
        localStorage.setItem("photo", response.photo);
        localStorage.setItem("email", response.email);

        return true;

    } else {
        toast.error(alertData.text);
        return false;
    }
};