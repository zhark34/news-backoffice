import toast from 'react-hot-toast';
import alertMap from '../Responses'

export const HandleUpdateNameResponse = (response) => {

    const msg = typeof response?.message === "object" ? response.message.message : response?.message;

    const alertData = alertMap[msg];

    if (!alertData) {
        toast.error("Ocurrió un error inesperado.");
        return false;
    }

    if (alertData.type === "success") {
        toast.success(alertData.text, { duration: 4000 });
        return true;
    }

    toast.error(alertData.text);
    return false;
};
