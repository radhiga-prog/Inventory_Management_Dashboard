
let suppliers = JSON.parse(localStorage.getItem("suppliers")) || [];

function displaySuppliers() {

    let output = "";

    suppliers.forEach(function(supplier) {
        output += `
            <tr>
                <td>${supplier.id}</td>
                <td>${supplier.name}</td>
                <td>${supplier.phone}</td>
                <td>${supplier.email}</td>
                <td>
                    <button class="btn btn-danger btn-sm"
                    onclick="deleteSupplier(${supplier.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });

    document.getElementById("supplierTable").innerHTML =
        output || `<tr><td colspan="5">No suppliers found</td></tr>`;
}

function addSupplier() {

    let name = document.getElementById("supplierName").value.trim();
    let phone = document.getElementById("supplierPhone").value.trim();
    let email = document.getElementById("supplierEmail").value.trim();

    if (!name || !phone || !email) {
        alert("Please fill all fields");
        return;
    }

    suppliers.push({
        id: Date.now(),
        name: name,
        phone: phone,
        email: email
    });

    localStorage.setItem("suppliers", JSON.stringify(suppliers));

    document.getElementById("supplierName").value = "";
    document.getElementById("supplierPhone").value = "";
    document.getElementById("supplierEmail").value = "";

    displaySuppliers();

    alert("Supplier Added Successfully!");
}

function deleteSupplier(id) {

    if (confirm("Delete this supplier?")) {
        suppliers = suppliers.filter(function(supplier) {
            return supplier.id !== id;
        });

        localStorage.setItem("suppliers", JSON.stringify(suppliers));
        displaySuppliers();
    }
}

displaySuppliers();
