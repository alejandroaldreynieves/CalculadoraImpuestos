/**
 * Calcula el precio sin impuestos de un producto.
 * @param {number} precio - Precio del producto.
 * @param {number} cantidad - Cantidad de productos.
 * @returns {number} Subtotal.
 */
function calcularSubtotal(precio, cantidad) {
    return precio * cantidad;
}

/**
 * Calcula el importe del impuesto.
 * @param {number} subtotal - Precio total sin impuestos.
 * @param {number} porcentaje - Porcentaje de impuesto.
 * @returns {number} Importe del impuesto.
 */
function calcularImpuesto(subtotal, porcentaje) {
    return subtotal * (porcentaje / 100);
}

/**
 * Calcula el precio final con impuestos.
 * @param {number} subtotal - Subtotal sin impuestos.
 * @param {number} impuesto - Importe del impuesto.
 * @returns {number} Precio final.
 */
function calcularTotal(subtotal, impuesto) {
    return subtotal + impuesto;
}

const precio = 20;
const cantidad = 3;
const porcentajeIVA = 21;
const porcentajeDescuento = 10;

const subtotal = calcularSubtotal(precio, cantidad);
const impuesto = calcularImpuesto(subtotal, porcentajeIVA);
const total = calcularTotal(subtotal, impuesto);

console.log("Subtotal:", subtotal.toFixed(2), "€");
console.log("IVA:", impuesto.toFixed(2), "€");
console.log("Total:", total.toFixed(2), "€");
const precioConDescuento = calcularDescuento(total, porcentajeDescuento);
console.log("Total con descuento:", precioConDescuento.toFixed(2), "€");
/**
 * Calcula el ahorro aplicado a un precio.
 * @param {number} precio - Precio original.
 * @param {number} descuento - Porcentaje de descuento.
 * @returns {number} Precio descontado.
 */
function calcularDescuento(precio, descuento) {
    if (descuento < 0 || descuento > 100) {
        throw new Error("El descuento debe estar entre 0 y 100");
    }
    return precio - (precio * descuento / 100);
}
