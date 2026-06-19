// Hàm tạo 1 hàng <tr> cho mỗi sản phẩm
function renderRow(product, index) {
  const badgeClass = product.state === 'Còn hàng' ? 'badge bg-success p-2' : 'badge bg-danger p-2';
  const costFormatted = product.cost.toLocaleString('vi-VN') + ' đ';

  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td>${index + 1}</td>
    <td>${product.name}</td>
    <td>${product.type}</td>
    <td class="text-nowrap">${costFormatted}</td>
    <td><span class="${badgeClass}">${product.state}</span></td>
    <td>
      <div class="d-flex gap-2">
        <button class="btn btn-primary btn-sm">Sửa</button>
        <button class="btn btn-danger btn-sm">Xóa</button>
      </div>
    </td>
  `;
  return tr;
}

// Hàm render toàn bộ bảng
function renderTable(products) {
  const tbody = document.getElementById('product-tbody');
  tbody.innerHTML = '';
  products.forEach((product, index) => {
    tbody.appendChild(renderRow(product, index));
  });
}

// Khởi chạy khi trang đã load xong
renderTable(data.products);
