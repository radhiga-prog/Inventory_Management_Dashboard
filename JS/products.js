let products = JSON.parse(localStorage.getItem("products")) || [];

function showForm() {
    document.getElementById("productForm").style.display = "block";
}

function hideForm() {
    document.getElementById("productForm").style.display = "none";
}

function displayProducts() {

    let search = document.getElementById("searchProduct").value.toLowerCase();

    let output = "";

    let filteredProducts = products.filter(function(product) {
        return product.name.toLowerCase().includes(search);
    });

    filteredProducts.forEach(function(product) {

        output += `
            <tr>
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>${product.category}</td>
                <td>${product.quantity}</td>
                <td>₹${Number(product.price).toLocaleString("en-IN")}</td>
                <td>
                    <button class="btn btn-danger btn-sm"
                    onclick="deleteProduct(${product.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    });

    document.getElementById("productTable").innerHTML =
        output || `<tr><td colspan="6" class="text-center">No products found</td></tr>`;

}

function addProduct() {

    let name = document.getElementById("productName").value.trim();

    let category = document.getElementById("category").value.trim();

    let quantity = Number(document.getElementById("quantity").value);

    let price = Number(document.getElementById("price").value);

    if (!name || !category ||
        document.getElementById("quantity").value === "" ||
        document.getElementById("price").value === "" ||
        quantity < 0 || price < 0) {

        alert("Please enter valid product details");
        return;
    }

    let newProduct = {
        id: products.length + 101,
        name: name,
        category: category,
        quantity: quantity,
        price: price
    };

    products.push(newProduct);

    localStorage.setItem("products", JSON.stringify(products));

    alert("Product Added Successfully!");

    document.getElementById("productName").value = "";
    document.getElementById("category").value = "";
    document.getElementById("quantity").value = "";
    document.getElementById("price").value = "";

    hideForm();

    displayProducts();

}

function deleteProduct(id) {

    if (confirm("Are you sure you want to delete this product?")) {

        products = products.filter(function(product) {
            return product.id !== id;
        });

        localStorage.setItem("products", JSON.stringify(products));

        displayProducts();

    }

}

displayProducts();
