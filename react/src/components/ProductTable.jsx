import ProductRow from "./ProductRow.jsx"

function ProductTable({products}) {
  let count = 1;  
  return (
    <div className="table-responsive">
    <table className="table table-striped align-middle table-sm">
        <thead>
            <tr className="text-nowrap">
                <th>STT</th>
                <th>Tên sản phẩm</th>
                <th>Danh mục</th>
                <th>Giá</th>
                <th>Trạng thái</th>
                <th>Hành động</th>
            </tr>
        </thead>
        <tbody>
              {
                products.map((product,index) => (
                  <ProductRow
                    key={product.id}
                    product={product}
                    count={index + 1}
                    />
                ))
              }
        </tbody>
    </table>
    </div>
  )
}

export default ProductTable