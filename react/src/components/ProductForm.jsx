
function ProductForm({onAdd}) {
  return (
   <form>
        <div>
            <label htmlFor="name">Tên sản phẩm</label>
            <input type="type"className="form-control" placeholder="Nhập tên sản phẩm"/>
        </div>
        
        <div>
            <label htmlFor="type">Danh mục</label>
            <select className="form-select">
                <option>--Chọn danh mục--</option>
                <option>Điện thoại</option>
                <option>Máy tính bảng</option>
                <option>Phụ kiện</option>
                <option>Laptop</option>
                <option>Tai nghe</option>
            </select>
        </div>

        <div>
            <label htmlFor="cost">Giá</label>
            <input type="text" className="form-control"/>
        </div>

        <div>
            <label htmlFor="state">Trạng thái còn hàng</label>
            <select className="form-select">
                <option>Còn hàng</option>
                <option>Hết hàng</option>
            </select>
        </div>
       <div className="mt-3 d-flex">
            <button className="btn btn-primary px-5" type="submit">Thêm sản phẩm</button>
            <button className="btn btn-danger ms-3 me-0">Làm mới form</button>
       </div>
    </form> 
  )
}

export default ProductForm