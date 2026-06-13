import ProductRow from "./ProductRow.jsx"

function ProductTable({products}) {
  return (
    <table className="table table-striped align-middle">
        <thead>
            <tr>
                <th>STT</th>
                <th>Tên sản phẩm</th>
                <th>Danh mục</th>
                <th>Giá</th>
                <th>Trạng thái</th>
            </tr>
        </thead>
        <tbody>
              {
                products.map((product,index) => (
                  <ProductRow
                    key={product.id}
                    product={product}
                    index={index}
                    />
                ))
              }
        </tbody>
    </table>
  )
}

export default ProductTable