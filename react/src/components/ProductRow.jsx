function ProductRow({key,product,index}) {
  // sua item thanh row
    return (
    <tr>
        <td>{product.id}</td>
        <td>{product.name}</td>
        <td>{product.type}</td>
        <td className="bg-">{product.cost}</td>
        <td>
            <span className= {product.state==="Còn hàng" ? "badge bg-success" : "badge bg-success"}>
              {product.state}
            </span>
        </td>
    </tr>
  )
}

export default ProductRow