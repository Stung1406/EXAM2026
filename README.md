Đây là bài mẫu được code tay gần như 100% bởi em Tùng trong quá trình ôn tập môn nền tảng web
Ước gì được chui gầm ô tô

App.jsx
├── State: products (mảng sản phẩm, lấy từ data.js)
│
├── <ProductForm onAdd={handleAdd} />
│ │
│ │ Người dùng nhập form
│ │ → handleChange → cập nhật state form
│ │ → nhấn "Thêm sản phẩm"
│ │ → handleSubmit → validateForm()
│ │ ├── [LỖI] → hiện thông báo lỗi, dừng
│ │ └── [OK] → tạo newProduct { id, name, type, cost, state }
│ │ → gọi onAdd(newProduct) ──────────────┐
│ │ → reset form │
│ │
├── handleAdd(newProduct) ◄─────────────────────────────────────┘
│ └── setProducts([newProduct, ...products])
│ ↓
│ React re-render
│
└── <ProductTable products={products} />
└── Hiển thị danh sách mới (có sản phẩm vừa thêm ở đầu)
