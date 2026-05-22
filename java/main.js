const defaultProducts = [
    { 
        id: 1, name: "iPhone 15 Pro Max", price: 29990000, img: "image/ip15.jpg",
        colors: [{ name: "Titan Tự Nhiên", hex: "#8a847c" }, { name: "Titan Xanh", hex: "#2f4452" }, { name: "Titan Đen", hex: "#232426" }],
        storages: [{ version: "256GB", extraPrice: 0 }, { version: "512GB", extraPrice: 5500000 }, { version: "1TB", extraPrice: 11000000 }],
        specs: ["Màn hình: 6.7 inch, Super Retina XDR", "Chip: Apple A17 Pro 3nm", "Pin: 4441 mAh"]
    },
    { 
        id: 2, name: "Samsung Galaxy S24 Ultra", price: 27990000, img: "image/sss24.jpg",
        colors: [{ name: "Vàng Titan", hex: "#ded0b7" }, { name: "Tím Titan", hex: "#4d465c" }, { name: "Xám Titan", hex: "#75787b" }],
        storages: [{ version: "256GB", extraPrice: 0 }, { version: "512GB", extraPrice: 3500000 }, { version: "1TB", extraPrice: 7000000 }],
        specs: ["Màn hình: 6.8 inch, Dynamic AMOLED 2X", "Chip: Snapdragon 8 Gen 3", "Pin: 5000 mAh"]
    },
    { 
        id: 3, name: "Xiaomi 14 Ultra 5G", price: 26490000, img: "image/xiaomi.jpg",
        colors: [{ name: "Đen", hex: "#111111" }, { name: "Trắng", hex: "#ffffff" }],
        storages: [{ version: "512GB", extraPrice: 0 }],
        specs: ["Màn hình: 6.73 inch, AMOLED WQHD+", "Chip: Snapdragon 8 Gen 3", "Pin: 5000 mAh"]
    },
    { 
        id: 4, name: "ASUS ROG Phone 8 Pro", price: 28990000, img: "image/ASUS.jpg",
        colors: [{ name: "Phantom Black", hex: "#1a1a1a" }],
        storages: [{ version: "512GB", extraPrice: 0 }, { version: "1TB", extraPrice: 5000000 }],
        specs: ["Màn hình: 6.78 inch, AMOLED 165Hz", "Chip: Snapdragon 8 Gen 3", "Pin: 5500 mAh"]
    },
    { 
        id: 5, name: "Samsung Galaxy Z Fold5", price: 31990000, img: "image/ssz5.jpg",
        colors: [{ name: "Xanh Icy", hex: "#cbdce6" }, { name: "Đen Phantom", hex: "#1c1d21" }],
        storages: [{ version: "256GB", extraPrice: 0 }, { version: "512GB", extraPrice: 3000000 }],
        specs: ["Màn hình chính: 7.6 inch", "Chip: Snapdragon 8 Gen 2", "Pin: 4400 mAh"]
    },
    { 
        id: 6, name: "Oppo Find X7 Ultra", price: 21500000, img: "image/oppo.jpg",
        colors: [{ name: "Xanh Đại Dương", hex: "#203a54" }, { name: "Nâu Sáp", hex: "#876445" }],
        storages: [{ version: "256GB", extraPrice: 0 }, { version: "512GB", extraPrice: 2500000 }],
        specs: ["Màn hình: 6.82 inch OLED", "Chip: Snapdragon 8 Gen 3"]
    },
    { 
        id: 7, name: "iPhone 14 Plus", price: 19290000, img: "image/ip14.jpg",
        colors: [{ name: "Xanh Dương", hex: "#a2bccc" }, { name: "Tím", hex: "#e0d3e8" }, { name: "Đỏ", hex: "#e11d2a" }],
        storages: [{ version: "128GB", extraPrice: 0 }, { version: "256GB", extraPrice: 3000000 }],
        specs: ["Màn hình: 6.7 inch", "Chip: Apple A15 Bionic", "Pin: 4325 mAh"]
    },
    { 
        id: 8, name: "Google Pixel 8 Pro", price: 18500000, img: "image/Google.jpg",
        colors: [{ name: "Xanh Mint", hex: "#bfe3db" }, { name: "Đen Obsidian", hex: "#292929" }],
        storages: [{ version: "128GB", extraPrice: 0 }, { version: "256GB", extraPrice: 2000000 }],
        specs: ["Màn hình: 6.7 inch LTPO OLED", "Chip: Google Tensor G3"]
    },
    { 
        id: 9, name: "Samsung Galaxy S23 Ultra", price: 18990000, img: "image/sss24.jpg",
        colors: [{ name: "Xanh Botanic", hex: "#434c44" }, { name: "Tím Lilac", hex: "#dbcbdb" }],
        storages: [{ version: "256GB", extraPrice: 0 }, { version: "512GB", extraPrice: 2500000 }],
        specs: ["Màn hình: 6.8 inch QHD+", "Chip: Snapdragon 8 Gen 2"]
    },
    { 
        id: 10, name: "Xiaomi Redmi Note 13 Pro", price: 6790000, img: "image/xiaomi13.jpg",
        colors: [{ name: "Xanh Băng Giá", hex: "#d1e4eb" }, { name: "Đen Màn Đêm", hex: "#1f2022" }],
        storages: [{ version: "128GB", extraPrice: 0 }, { version: "256GB", extraPrice: 800000 }],
        specs: ["Màn hình: 6.67 inch", "Chip: Snapdragon 7s Gen 2", "Pin: 5100 mAh"]
    },
    { 
        id: 11, name: "Oppo Reno11 Pro 5G", price: 13990000, img: "image/oppo11.jpg",
        colors: [{ name: "Trắng Ngọc Trai", hex: "#f5f7f8" }, { name: "Xám San Hô", hex: "#4e5154" }],
        storages: [{ version: "256GB", extraPrice: 0 }],
        specs: ["Màn hình: 6.7 inch AMOLED", "Sạc siêu tốc: SuperVOOC 80W"]
    }
];

// Lấy sản phẩm và giỏ hàng từ localStorage
let products = JSON.parse(localStorage.getItem("toanStore_Products")) || defaultProducts;
if (!localStorage.getItem("toanStore_Products")) {
    localStorage.setItem("toanStore_Products", JSON.stringify(products));
}

let cart = JSON.parse(localStorage.getItem("toanStore_Cart")) || [];

// Biến lưu trạng thái đang tương tác trong modal chi tiết
let currentProduct = null;
let selectedColor = "";
let selectedStorage = "";
let selectedStoragePrice = 0;
let basePrice = 0;

// Hiển thị sản phẩm ở trang chủ
function renderFrontEndProducts() {
    const productGrid = document.getElementById("productGrid");
    if (!productGrid) return;
    productGrid.innerHTML = ""; 

    products.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.setAttribute("onclick", `openProductModal(${product.id})`);
        card.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <h4>${product.name}</h4>
            <p class="price">Giá từ: ${product.price.toLocaleString('vi-VN')} đ</p>
            <span style="font-size:11px; color:#007bff; font-weight:bold;">👉 Bấm xem chi tiết</span>
        `;
        productGrid.appendChild(card);
    });
    updateCartCount(); // Cập nhật số lượng giỏ hàng trên badge menu
}

// Mở modal thông tin chi tiết
window.openProductModal = function(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    currentProduct = product;
    basePrice = product.price;
    selectedStoragePrice = 0;
    selectedStorage = product.storages[0] ? product.storages[0].version : "Tiêu chuẩn";
    selectedColor = product.colors[0] ? product.colors[0].name : "Tiêu chuẩn";

    document.getElementById("modalImg").src = product.img;
    document.getElementById("modalName").innerText = product.name;
    
    const storageContainer = document.getElementById("modalStorages");
    storageContainer.innerHTML = "";
    product.storages.forEach((st, idx) => {
        const active = idx === 0 ? "active" : "";
        storageContainer.innerHTML += `<button class="storage-btn ${active}" onclick="selectStorage(this, '${st.version}', ${st.extraPrice})">${st.version}</button>`;
    });

    const colorContainer = document.getElementById("modalColors");
    colorContainer.innerHTML = "";
    product.colors.forEach((cl, idx) => {
        const active = idx === 0 ? "active" : "";
        colorContainer.innerHTML += `<span class="color-dot ${active}" style="background-color: ${cl.hex}" title="${cl.name}" onclick="selectModalColor(this, '${cl.name}')"></span>`;
    });
    document.getElementById("modalSelectedColor").innerText = selectedColor;

    const specsContainer = document.getElementById("modalSpecs");
    specsContainer.innerHTML = "";
    product.specs.forEach(sp => { specsContainer.innerHTML += `<li>${sp}</li>`; });

    updateModalPrice();
    document.getElementById("productModal").style.display = "block";
}

window.closeModal = function() { document.getElementById("productModal").style.display = "none"; }
window.selectStorage = function(btn, version, extraPrice) {
    document.querySelectorAll(".storage-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selectedStorage = version;
    selectedStoragePrice = extraPrice;
    updateModalPrice();
}
window.selectModalColor = function(dot, colorName) {
    document.querySelectorAll("#modalColors .color-dot").forEach(d => d.classList.remove("active"));
    dot.classList.add("active");
    selectedColor = colorName;
    document.getElementById("modalSelectedColor").innerText = colorName;
}
function updateModalPrice() {
    const total = basePrice + selectedStoragePrice;
    document.getElementById("modalPrice").innerText = total.toLocaleString('vi-VN') + " đ";
}

// LOGIC XỬ LÝ THÊM VÀO GIỎ HÀNG
document.getElementById("modalBuyBtn").addEventListener("click", function() {
    const finalPrice = basePrice + selectedStoragePrice;
    
    // Tạo object sản phẩm trong giỏ
    const cartItem = {
        id: currentProduct.id,
        name: currentProduct.name,
        img: currentProduct.img,
        color: selectedColor,
        storage: selectedStorage,
        price: finalPrice,
        quantity: 1
    };

    // Kiểm tra trùng lặp (nếu trùng cả ID, màu và dung lượng thì tăng số lượng)
    const existingItem = cart.find(item => item.id === cartItem.id && item.color === cartItem.color && item.storage === cartItem.storage);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push(cartItem);
    }

    // Lưu vào LocalStorage
    localStorage.setItem("toanStore_Cart", JSON.stringify(cart));
    
    // Thông báo thành công và cập nhật giao diện
    alert(`🎉 Đã thêm vào giỏ hàng thành công:\n${cartItem.name} (${cartItem.storage} - ${cartItem.color})`);
    updateCartCount();
    closeModal();
});

// Hàm cập nhật số lượng hiển thị trên icon giỏ hàng ở thanh Menu
function updateCartCount() {
    const countElement = document.getElementById("cartCount");
    if (!countElement) return;
    const totalQty = cart.reduce((total, item) => total + item.quantity, 0);
    countElement.innerText = totalQty;
}

// XỬ LÝ MODAL HIỂN THỊ GIỎ HÀNG
window.openCartModal = function() {
    const cartModal = document.getElementById("cartModal");
    const cartItemsList = document.getElementById("cartItemsList");
    const cartTotalPrice = document.getElementById("cartTotalPrice");
    
    cartItemsList.innerHTML = "";
    
    if (cart.length === 0) {
        cartItemsList.innerHTML = `<p style="text-align:center; color:#999; padding:20px 0;">Giỏ hàng trống trơn. Hãy lựa chọn sản phẩm nhé!</p>`;
        cartTotalPrice.innerText = "0 đ";
    } else {
        let totalCartMoney = 0;
        
        cart.forEach((item, index) => {
            totalCartMoney += (item.price * item.quantity);
            
            const itemRow = document.createElement("div");
            itemRow.className = "cart-item-row";
            itemRow.innerHTML = `
                <img src="${item.img}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>Phiên bản: <span>${item.storage}</span> | Màu: <span>${item.color}</span></p>
                    <p class="cart-item-price">${item.price.toLocaleString('vi-VN')} đ x ${item.quantity}</p>
                </div>
                <button class="remove-item-btn" onclick="removeCartItem(${index})">Xóa</button>
            `;
            cartItemsList.appendChild(itemRow);
        });
        
        cartTotalPrice.innerText = totalCartMoney.toLocaleString('vi-VN') + " đ";
    }
    
    cartModal.style.display = "block";
}

window.closeCartModal = function() { document.getElementById("cartModal").style.display = "none"; }

// Xóa từng sản phẩm trong giỏ
window.removeCartItem = function(index) {
    cart.splice(index, 1);
    localStorage.setItem("toanStore_Cart", JSON.stringify(cart));
    updateCartCount();
    openCartModal(); // Tải lại bảng giỏ hàng
}

// Xóa toàn bộ giỏ hàng
window.clearCart = function() {
    if (confirm("Bạn có chắc chắn muốn xóa toàn bộ giỏ hàng không?")) {
        cart = [];
        localStorage.setItem("toanStore_Cart", JSON.stringify(cart));
        updateCartCount();
        openCartModal();
    }
}

// Đóng modal khi click ra vùng ngoài
window.onclick = function(event) {
    const pModal = document.getElementById("productModal");
    const cModal = document.getElementById("cartModal");
    if (event.target == pModal) pModal.style.display = "none";
    if (event.target == cModal) cModal.style.display = "none";
}

document.addEventListener("DOMContentLoaded", renderFrontEndProducts);