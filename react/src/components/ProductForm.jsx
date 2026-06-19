import React, { useState } from 'react';

const initialForm = {
  name: '',
  type: '',
  cost: '',
  state: 'Còn hàng',
};

function ProductForm({onAdd}) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  function validateForm() {
    const newErrors = {};
    if (!form.name.trim() || !form.type.trim() || !form.cost.trim()) {
      newErrors.general = 'Các trường thông tin không được bỏ trống!';
    }
    if (form.name && form.name.length > 50) {
      newErrors.name = 'Tên sản phẩm không được quá 50 ký tự!';
    }
    if (form.cost && isNaN(Number(form.cost))) {
      newErrors.cost = 'Giá phải là một số hợp lệ!';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleChange(e) {
    const {name,value} = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]:''}));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validateForm()) return;

    const newProduct = {
      id: Date.now(),
      ...form,
    };

    onAdd(newProduct);
    setErrors({});
  }

  function handleReset() {
    setForm(initialForm);
    setErrors({});
  }

  return (
    <form onSubmit={handleSubmit}>
      {errors.general && <div className="text-danger mb-2">{errors.general}</div>}
      <div>
        <label htmlFor="name">Tên sản phẩm</label>
        <input
          id="name"
          name="name"
          type="text"
          className={`form-control ${errors.name || (errors.general && !form.name) ? 'is-invalid' : ''}`}
          placeholder="Nhập tên sản phẩm"
          value={form.name}
          onChange={handleChange}
        />
        {errors.name && <div className="text-danger">{errors.name}</div>}
      </div>

      <div>
        <label htmlFor="type">Danh mục</label>
        <select
          id="type"
          name="type"
          className={`form-select ${errors.general && !form.type ? 'is-invalid' : ''}`}
          value={form.type}
          onChange={handleChange}
        >
          <option value="">--Chọn danh mục--</option>
          <option value="Điện thoại">Điện thoại</option>
          <option value="Máy tính bảng">Máy tính bảng</option>
          <option value="Phụ kiện">Phụ kiện</option>
          <option value="Laptop">Laptop</option>
          <option value="Tai nghe">Tai nghe</option>
        </select>
      </div>

      <div>
        <label htmlFor="cost">Giá</label>
        <input
          id="cost"
          name="cost"
          type="text"
          placeholder="Nhap thong tin gia ca"
          className={`form-control ${errors.cost || (errors.general && !form.cost) ? 'is-invalid' : ''}`}
          value={form.cost}
          onChange={handleChange}
        />
        {errors.cost && <div className="text-danger">{errors.cost}</div>}
      </div>

      <div>
        <label htmlFor="state">Trạng thái còn hàng</label>
        <select
          id="state"
          name="state"
          className="form-select"
          value={form.state}
          onChange={handleChange}
        >
          <option value="Còn hàng">Còn hàng</option>
          <option value="Hết hàng">Hết hàng</option>
        </select>
      </div>

      <div className="mt-3 d-flex gap-2">
        <button className="btn btn-primary" style={{flex: 2}} type="submit">Thêm sản phẩm</button>
        <button className="btn btn-danger" style={{flex: 1}} type="button" onClick={handleReset}>Làm mới form</button>
      </div>
    </form>
  );
}

export default ProductForm;