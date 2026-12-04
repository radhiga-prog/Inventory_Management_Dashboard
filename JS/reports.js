
let products = JSON.parse(localStorage.getItem("products")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];

let totalStock = products.reduce(function(total, product) {
    return total + Number(product.quantity);
}, 0);

document.getElementById("reportProducts").innerText = products.length;
document.getElementById("reportStock").innerText = totalStock;
document.getElementById("reportOrders").innerText = orders.length;

let lowProducts = products.filter(function(product) {
    return product.quantity <= 10;
});

let output = "";

lowProducts.forEach(function(product) {

    output += `
        <tr>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>${product.quantity}</td>
        </tr>
    `;

});

document.getElementById("lowStockTable").innerHTML =
    output || `<tr><td colspan="3">No low stock products</td></tr>`;
