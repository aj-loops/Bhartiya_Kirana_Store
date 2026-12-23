
// Get the button from HTML
const addProductBtn = document.getElementById("addProductBtn");

// Get the product table
const productTable = document.getElementById("productTable");

// Get the total products element
const totalProducts = document.getElementById("totalProducts");


// Add click event to the button
addProductBtn.addEventListener("click", function () {

    // Ask user for product details
    const name = prompt("Enter product name:");

    if (!name || !name.trim()) {
        return;
    }

    const category = prompt("Enter product category:");

    if (!category || !category.trim()) {
        return;
    }

    const price = Number(prompt("Enter product price:"));

    if (!Number.isFinite(price) || price <= 0) {
        alert("Please enter a valid price.");
        return;
    }

    const stock = Number(prompt("Enter stock quantity:"));

    if (!Number.isInteger(stock) || stock < 0) {
        alert("Please enter a valid stock quantity.");
        return;
    }


    // Generate a new row
    const newRow = document.createElement("tr");

    newRow.innerHTML = `
        <td>-</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
    `;

    // Insert user data safely
    newRow.cells[1].textContent = name.trim();
    newRow.cells[2].textContent = category.trim();
    newRow.cells[3].textContent = "₹" + price.toFixed(2);
    newRow.cells[4].textContent = stock;


    // Add row to table
    productTable.appendChild(newRow);


    // Update total products
    totalProducts.textContent =
        Number(totalProducts.textContent) + 1;

    alert("Product added successfully!");

});
