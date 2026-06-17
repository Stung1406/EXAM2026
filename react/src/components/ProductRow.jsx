function ProductRow({key,product,count}) {
  // sua item thanh row

  return (
    <tr>
        <td>{count}</td>
        <td>{product.name}</td>
        <td>{product.type}</td>
        <td className="text-nowrap">{Number(product.cost).toLocaleString('vi-VN')} đ</td>
        <td>
            <span className= {product.state==="Còn hàng" ? "badge bg-success p-2" : "badge bg-danger p-2"}>
              {product.state}
            </span>
        </td>
        <td>
          <div className="d-flex gap-2">
            <button className="btn btn-primary">Sửa</button>
            <button className="btn btn-danger">Xóa</button>
          </div>
        </td>
    </tr>
  )
}

export default ProductRow