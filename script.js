// Food Items Data
const menuItems = [
    {
        dish: "Pizza",
        flavor: "Royal Crown",
        price: "Rs. 1700",
        numericPrice: 1700,
        quantity: "2"
    },
    {
        dish: "1.5 Liter Cold Drink",
        flavor: "Coca-Cola",
        price: "Rs. 220",
        numericPrice: 220,
        quantity: "3"
    },
    {
        dish: "Imli Plus Churan",
        flavor: "Imli Plus Churan",
        price: "Rs. 150",
        numericPrice: 150,
        quantity: "10 + 10"
    },
    {
        dish: "Salad",
        flavor: "Russian",
        price: "Rs. 960",
        numericPrice: 960,
        quantity: "2"
    },
    {
        dish: "Zinger Shawarma",
        flavor: "Zinger",
        price: "Rs. 2400",
        numericPrice: 2400,
        quantity: "8"
    },
    {
        dish: "Spray",
        flavor: "Snow",
        price: "Rs. 200",
        numericPrice: 200,
        quantity: "1 and 2"
    },
    {
        dish: "Fries",
        flavor: "Street Food & Banana Chips Masala",
        price: "Rs. 130",
        numericPrice: 130,
        quantity: "1"
    }
];

let isHighlighted = false;

// Function to render data inside the table
function renderTable(data) {
    const tableBody = document.getElementById("tableBody");
    const itemCount = document.getElementById("itemCount");
    
    tableBody.innerHTML = "";
    itemCount.textContent = `Total Items: ${data.length}`;

    data.forEach((item, index) => {
        const row = document.createElement("tr");
        
        // Highlight rows where price is greater than 1000
        if (isHighlighted && item.numericPrice > 1000) {
            row.classList.add("high-price-row");
        }

        row.innerHTML = `
            <td>${index + 1}</td>
            <td class="dish-name">${item.dish}</td>
            <td><span class="flavor-badge">${item.flavor}</span></td>
            <td class="price-tag">${item.price}</td>
            <td><span class="qty-badge">${item.quantity}</span></td>
        `;
        tableBody.appendChild(row);
    });
}

// Live search function to filter by dish or flavor
function filterTable() {
    const query = document.getElementById("searchInput").value.toLowerCase();
    
    const filteredData = menuItems.filter(item => 
        item.dish.toLowerCase().includes(query) || 
        item.flavor.toLowerCase().includes(query)
    );
    
    renderTable(filteredData);
}

// Toggle highlight for items priced above Rs. 1000
function toggleHighlight() {
    isHighlighted = !isHighlighted;
    const btn = document.getElementById("highlightBtn");
    
    if (isHighlighted) {
        btn.textContent = "❌ Remove Highlight";
        btn.style.backgroundColor = "#e67e22";
    } else {
        btn.textContent = "✨ Highlight Expensive Items";
        btn.style.backgroundColor = "#2c3e50";
    }
    
    filterTable();
}

// Render the full table when the page loads
window.onload = () => {
    renderTable(menuItems);
};
