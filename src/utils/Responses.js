



const alertMap = {
    // --- Errores de Login / Autenticación ---
    "No se encontró el periodista con la ID indicada": {
        type: "error",
        text: "No se pudo encontrar al periodista con el ID proporcionado."
    },
    "No se encontró el periodista con la id indicada": {
        type: "error",
        text: "No se pudo encontrar al periodista con el ID proporcionado."
    },
    "Contraseña errónea, pruebe de vuelta": {
        type: "error",
        text: "La contraseña ingresada es incorrecta."
    },
    "El periodista no está registrado": {
        type: "error",
        text: "El periodista no se encuentra registrado en el sistema."
    },
    "Periodista autenticado con éxito": {
        type: "success",
        text: "Has iniciado sesión correctamente."
    },
    "Sesion cerrada": {
        type: "success",
        text: "Has cerrado sesión exitosamente."
    },
    "La sesión no coincide con el usuario": {
        type: "error",
        text: "Error de seguridad: La sesión no coincide."
    },
    "Refresh token inválido": {
        type: "error",
        text: "Tu sesión ha expirado, por favor ingresa nuevamente."
    },
    "Error al cerrar sesion": {
        type: "error",
        text: "Ocurrió un error al intentar cerrar la sesión."
    },
    "Error del servidor al ingresar": {
        type: "error",
        text: "Error del servidor al intentar entrar. Intenta más tarde."
    },

    // --- Redes Sociales ---
    "Ya existe la red social": {
        type: "error",
        text: "Esta red social ya ha sido agregada."
    },
    "Error al agregar la red social": {
        type: "error",
        text: "No se pudo agregar la red social."
    },
    "No existe la red social que se quiere actualizar": {
        type: "error",
        text: "La red social que intentas editar no existe."
    },
    "Error al actualizar la red social": {
        type: "error",
        text: "No se pudo actualizar la red social."
    },
    "No existe la red social que se quiere eliminar": {
        type: "error",
        text: "La red social que intentas borrar no existe."
    },
    "Error al eliminar la red social": {
        type: "error",
        text: "No se pudo eliminar la red social."
    },
    "Red social agregada": {
        type: "success",
        text: "Red social agregada correctamente."
    },
    "Red social actualizada": {
        type: "success",
        text: "Red social actualizada correctamente."
    },
    "Red social eliminada": {
        type: "success",
        text: "Red social eliminada correctamente."
    },

    // --- Gestión de Periodistas / Registro ---
    "El periodista ya está registrado": {
        type: "error",
        text: "Este periodista ya se encuentra registrado."
    },
    "Error al intentar registrar al periodista": {
        type: "error",
        text: "Ocurrió un error durante el registro."
    },
    "Periodista eliminado": {
        type: "success",
        text: "El periodista ha sido eliminado correctamente."
    },
    "No tenes el rango para eliminar periodista": {
        type: "error",
        text: "No tienes permisos suficientes para realizar esta acción."
    },
    "No se encontró el periodista a eliminar": {
        type: "error",
        text: "No se encuentra el periodista que deseas eliminar."
    },
    "Error al eliminar el periodista": {
        type: "error",
        text: "Ocurrió un error al intentar eliminar al periodista."
    },

    // --- Email y Recuperación ---
    "Revisa tu email y segui los pasos": {
        type: "success",
        text: "Hemos enviado instrucciones a tu correo."
    },
    "Email enviado": {
        type: "success",
        text: "Correo electrónico enviado correctamente."
    },
    "El token ya no es válido": {
        type: "error",
        text: "El enlace de recuperación ha expirado o no es válido."
    },
    "Error del servidor al enviar el mail": {
        type: "error",
        text: "No se pudo enviar el correo. Intenta nuevamente."
    },
    "Error del servidor al restablecer la contraseña": {
        type: "error",
        text: "Error del servidor al intentar cambiar la contraseña."
    },

    // --- Actualización de Perfil (Nombre, Bio, Email, Pass, Foto) ---
    "Nombre cambiado con exito": {
        type: "success",
        text: "Tu nombre se actualizó correctamente."
    },
    "Error del servidor al actualizar el nombre": {
        type: "error",
        text: "Error al intentar guardar el nuevo nombre."
    },
    "Biografia cambiada con éxito": {
        type: "success",
        text: "Tu biografía se actualizó correctamente."
    },
    "Error del servidor al actualizar la biograia": {
        type: "error",
        text: "Error al intentar guardar la biografía."
    },
    "Email cambiada con éxito": {
        type: "success",
        text: "Tu email se actualizó correctamente."
    },
    "El email ya está registrado, prueba con otro": {
        type: "error",
        text: "Ese correo electrónico ya está en uso."
    },
    "Error del servidor al actualizar el email": {
        type: "error",
        text: "Error al intentar guardar el nuevo email."
    },
    "Contraseña cambiada con éxito": {
        type: "success",
        text: "Tu contraseña ha sido modificada."
    },
    "Error del servidor al actualizar contraseña": {
        type: "error",
        text: "Error al intentar guardar la nueva contraseña."
    },
    "Rol cambiado con éxito": {
        type: "success",
        text: "El rol del usuario ha sido actualizado."
    },
    "Error del servidor al actualizar el rol": {
        type: "error",
        text: "Error al intentar cambiar el rol."
    },
    "Foto de perfil actualizada con éxito": {
        type: "success",
        text: "Tu foto de perfil se ha actualizado."
    },
    "No se ha proporcionado ninguna imagen": {
        type: "error",
        text: "Debes seleccionar una imagen para subir."
    },
    "Error del servidor al cargar la foto": {
        type: "error",
        text: "Hubo un problema al subir la imagen."
    },
    "Error borrando temporal": {
        type: "error",
        text: "Error interno limpiando archivos temporales."
    }
};

export default alertMap;