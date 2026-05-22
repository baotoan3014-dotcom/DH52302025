// 1. Đồng bộ gọi đúng tên kho lưu trữ 'toanStore_Products' từ main.js
let products = JSON.parse(localStorage.getItem("toanStore_Products")) || [];

// Hàm hiển thị sản phẩm vào bảng quản lý
function renderAdminTable() {
    const tableBody = document.getElementById("adminTableBody");
    if (!tableBody) return;

    tableBody.innerHTML = "";

    // Nếu trong kho chưa có sản phẩm nào, tự động lấy dữ liệu mặc định từ trang chủ (nếu có) hoặc báo trống
    if (products.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="4" style="text-align:center; color:#999; padding:20px;">Không có sản phẩm nào trong kho dữ liệu. Hãy thêm mới hoặc tải lại trang chủ trước!</td></tr>`;
        return;
    }

    products.forEach((product, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td><img src="${product.img}" alt="${product.name}" style="width:50px; height:50px; object-fit:contain;"></td>
            <td><strong>${product.name}</strong></td>
            <td><span style="color: #dc3545; font-weight:bold;">${product.price.toLocaleString('vi-VN')} đ</span></td>
            <td><button class="btn btn-delete" onclick="deleteProduct(${index})" style="background-color:#dc3545; color:white; border:none; padding:5px 10px; border-radius:4px; cursor:pointer;">Xóa</button></td>
        `;
        tableBody.appendChild(row);
    });
}

// Xử lý sự kiện Submit Form để thêm sản phẩm mới
const productForm = document.getElementById("productForm");
if (productForm) {
    productForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("prodName").value;
        const price = parseInt(document.getElementById("prodPrice").value);
        const img = document.getElementById("prodImg").value;

        const newProduct = {
            id: Date.now(),
            name: name,
            price: price,
            img: img,
            colors: [{ name: "Mặc định", hex: "#000" }],
            storages: [{ version: "128GB", extraPrice: 0 }],
            specs: ["Sản phẩm mới thêm từ hệ thống quản trị Back-end"]
        };

        products.push(newProduct);
        // Lưu đúng tên kho chung để ngoài trang chủ index.html cũng nhận được sản phẩm mới này
        localStorage.setItem("toanStore_Products", JSON.stringify(products)); 
        
        renderAdminTable();
        productForm.reset();
        alert("Thêm sản phẩm mới thành công!");
    });
}

// Hàm xóa sản phẩm
window.deleteProduct = function(index) {
    if (confirm(`Bạn chắc chắn muốn xóa sản phẩm: ${products[index].name}?`)) {
        products.splice(index, 1);
        localStorage.setItem("toanStore_Products", JSON.stringify(products)); // Cập nhật đúng kho
        renderAdminTable();
    }
}

// Tự động chạy tải bảng khi mở trang quản trị
document.addEventListener("DOMContentLoaded", renderAdminTable);