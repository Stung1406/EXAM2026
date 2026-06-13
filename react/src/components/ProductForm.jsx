
function ProductForm() {
  return (
   <form>
        <div>
            <label>Tên sản phẩm</label>
            <input className="form-control" placeholder="Nhập tên sản phẩm"/>
        </div>
        
        <div>
            <label>Danh mục</label>
            <select className="form-select">
                <option>--Chọn danh mục--</option>
            </select>
        </div>

        <div>
            <label>Giá</label>
            <input className="form-control"/>
        </div>

        <div>
            <label>Trạng thái còn hàng</label>
            <select className="form-select">
                <option>Còn hàng</option>
            </select>
        </div>
       
    </form> 
  )
}

export default ProductForm