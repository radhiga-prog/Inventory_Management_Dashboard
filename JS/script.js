
// Get Products from LocalStorage

let products = JSON.parse(localStorage.getItem("products")) || [
    {
        id: 101,
        name: "Laptop",
        category: "Electronics",
        quantity: 35,
        price: 45000
    },
    {
        id: 102,
        name: "Mouse",
        category: "Accessories",
        quantity: 10,
        price: 500
    },
    {
        id: 103,
        name: "Keyboard",
        category: "Accessories",
        quantity: 52,
        price: 1200
    },
    {
        id: 104,
        name: "Monitor",
        category: "Electronics",
        quantity: 25,
        price: 12000
    },
    {
        id: 105,
        name: "Printer",
        category: "Office Equipment",
        quantity: 8,
        price: 8000
    },
    {
        id: 106,
        name: "Headphone",
        category: "Accessories",
        quantity: 20,
        price: 1500
    }
];

// Save Default Products

localStorage.setItem("products", JSON.stringify(products));

// Get Orders

let orders = JSON.parse(localStorage.getItem("orders")) || [];

// Dashboard Details

function displayDashboard() {

    let totalProducts = products.length;

    let totalStock = 0;

    let lowStock = 0;

    products.forEach(function(product) {

        totalStock += Number(product.quantity);

        if (product.quantity <= 10) {
            lowStock++;
        }

    });

    document.getElementById("totalProducts").innerText =
        totalProducts;

    document.getElementById("totalStock").innerText =
        totalStock;

    document.getElementById("lowStock").innerText =
        lowStock;

    document.getElementById("totalOrders").innerText =
        orders.length;

    // Display Products

    let output = "";

    products.slice(0, 5).forEach(function(product) {

        output += `
            <tr>
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>${product.category}</td>
                <td>${product.quantity}</td>
                <td>₹${Number(product.price).toLocaleString("en-IN")}</td>
            </tr>
        `;

    });

    document.getElementById("dashboardProducts").innerHTML =
        output;

}

// Run Dashboard

if (document.getElementById("totalProducts")) {
    displayDashboard();
}
