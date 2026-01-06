import toast from 'react-hot-toast';

export function UpdateNameValidations(data) {

    const messages = [];

    if (!data?.name || data.name.trim() === "") {
        messages.push("Ingrese un nombre");
    }

    if (messages.length > 0) {

        messages.forEach(message => {
            toast.error(message, {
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