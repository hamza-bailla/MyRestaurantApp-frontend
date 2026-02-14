const productForm = document.getElementById('productForm');
const productList = document.getElementById('productList');


const fetchProducts = async () => {
    const response = await fetch('http://localhost:3000/products');
    const products = await response.json();
    
    productList.innerHTML = products.map(p => `
        <tr>
            <td>${p.name}</td>
            <td>${p.price} DH</td>
            <td>${p.category}</td>
            <td>
                <i class="fa fa-edit text-warning btn-action" onclick="editProduct(${p.id}, '${p.name}', ${p.price}, '${p.category}', '${p.description}')"></i>
                <i class="fa fa-trash text-danger btn-action" onclick="deleteProduct(${p.id})"></i>
            </td>
        </tr>
    `).join('');
};


productForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    console.log("Tentative d'envoi du formulaire..."); 

    const idElement = document.getElementById('productId');
    const id = idElement ? idElement.value : null;

    const productData = {
        name: document.getElementById('p_name').value,
        price: parseFloat(document.getElementById('p_price').value),
        category: document.getElementById('p_category').value,
        description: document.getElementById('p_desc').value
    };

    console.log("Données prêtes :", productData); 

    try {
        const url = id ? `http://localhost:3000/products/${id}` : 'http://localhost:3000/products/add';
        const method = id ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(productData)
        });

        if (response.ok) {
            console.log("Succès serveur !");
            productForm.reset();
            fetchProducts();
            alert(id ? "Mis à jour !" : "Ajouté !");
        } else {
            const errorData = await response.json();
            console.error("Erreur serveur :", errorData);
        }
    } catch (error) {
        console.error("Erreur réseau ou crash JS :", error);
    }
});


window.deleteProduct = async (id) => {
    if (confirm("Supprimer ce plat ?")) {
        await fetch(`http://localhost:3000/products/${id}`, { method: 'DELETE' });
        fetchProducts();
    }
};


fetchProducts();