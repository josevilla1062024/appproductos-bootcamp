/**
 * 
 * @On(event = { "CREATE" }, entity = "appProductosProCodeSrv.Proveedores")
 * @param {cds.Request} request - User information, tenant-specific CDS model, headers and query parameters
 * @param {Function} next - Callback function to the next handler
 */
module.exports = async function(request, next) {
    // Obtener los datos del proveedor desde la solicitud
    const proveedorData = request.data;

    // Verificar si la información de contacto está definida
    if (proveedorData.contacto) {
        // Expresión regular para validar un correo electrónico
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        // Verificar si el contacto es un correo electrónico válido
        if (!emailRegex.test(proveedorData.contacto)) {
            // Lanzar un error si el correo no es válido
            //return request.error(400, 'El contacto debe ser un correo electrónico válido.');
            return request.reject(400, 'El contacto debe ser un correo electrónico válido.');
        }
    }

    // Verificar si la información del teléfono está definida
    if (proveedorData.telefono) {
        // Expresión regular para validar un número de teléfono mexicano estándar
        const telefonoRegex = /^\+52\d{10}$/;
        // Verificar si el teléfono es un número mexicano válido
        if (!telefonoRegex.test(proveedorData.telefono)) {
            // Lanzar un error si el teléfono no es válido
            //return request.error(400, 'El teléfono debe ser un número mexicano válido con el formato +52 seguido de 10 dígitos.');
            return request.reject(400, 'El teléfono debe ser un número mexicano válido con el formato +52 seguido de 10 dígitos.');
        }
    }

    // Continuar con el siguiente manejador si todas las validaciones pasan
    return next();
}