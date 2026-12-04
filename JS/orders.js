let products = JSON.parse(localStorage.getItem("products")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];

function saveData() {
    localStorage.setItem("products", JSON.stringify(products));
    localStorage.setItem("orders", JSON.stringify(orders));
}

// Load Products
function loadProducts() {
    let dropdown = document.getElementById("orderProduct");

    dropdown.innerHTML = `<option value="">Select Product</option>`;

    products.forEach(p => {
        dropdown.innerHTML += `
            <option value="${p.id}">
                ${p.name} - ₹${p.price} (Stock: ${p.quantity})
            </option>`;
    });
}

// Place Order
function addOrder() {
    let customer = document.getElementById("customerName").value.trim();
    let productID = document.getElementById("orderProduct").value;
    let quantity = Number(document.getElementById("orderQuantity").value);

    let product = products.find(p => String(p.id) === productID);

    if (!customer || !product || !Number.isInteger(quantity) || quantity <= 0) {
        return alert("Enter valid order details!");
    }

    if (quantity > Number(product.quantity)) {
        return alert("Insufficient Stock!");
    }

    let order = {
        id: "ORD" + (orders.length + 101),
        customer,
        productID: product.id,
        product: product.name,
        quantity,
        amount: Number(product.price )* quantity,
        status: "Pending"
    };

    product.quantity -= quantity;
    orders.push(order);

    saveData();
    displayOrders();
    loadProducts();
    checkLowStock();

    document.getElementById("customerName").value = "";
    document.getElementById("orderProduct").value = "";
    document.getElementById("orderQuantity").value = "";

    alert("Order Placed Successfully!");
}

// Display Orders
function displayOrders() {
    let table = document.getElementById("orderTable");
    table.innerHTML = "";

    if (orders.length === 0) {
        table.innerHTML = `<tr><td colspan="7">No Orders Available</td></tr>`;
        return;
    }

    orders.forEach(order => {
        table.innerHTML += `
            <tr>
                <td>${order.id}</td>
                <td>${order.customer}</td>
                <td>${order.product}</td>
                <td>${order.quantity}</td>
                <td>₹${Number(order.amount || 0).toLocaleString("en-IN")}</td>
                <td><span class="badge bg-${order.status === "Cancelled" ? "danger" : "warning"}">${order.status}</span></td>
               <td>
                    ${order.status === "Pending" ?
                    `
                    <button class="btn btn-success btn-sm"
                    onclick="completeOrder('${order.id}')">
                        Complete
                    </button>

                    <button class="btn btn-danger btn-sm"
                    onclick="cancelOrder('${order.id}')">
                        Cancel
                    </button>
                    ` :
                    "No Action"}
                </td>
            </tr>`;
    });
}

// Cancel Order
function completeOrder(id) {

    let order = orders.find(o => o.id === id);

    if (!order || order.status !== "Pending") {
        return;
    }

    order.status = "Completed";

    saveData();
    displayOrders();

    alert("Order Completed Successfully!");
}

// Low Stock Alert
function checkLowStock() {
    let lowStock = products.filter(p => Number(p.quantity) <= 10);
    let box = document.getElementById("lowStockAlert");

    box.innerHTML = lowStock.length
        ? `<div class="alert alert-warning">⚠ Low Stock: ${lowStock.map(p => p.name + " (" + p.quantity + ")").join(", ")}</div>`
        : "";
}

// Page Load
document.addEventListener("DOMContentLoaded", () => {
    loadProducts();
    displayOrders();
    checkLowStock();
});
