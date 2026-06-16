import { useState } from 'react'
import './App.css'
import ProductForm from './components/ProductForm.jsx'
import ProductTable from './components/ProductTable.jsx'
import data from './data/data.js'

function App() {

  const [products,setProducts] = useState(data.Product)
  
  const handleAdd = (newProduct) => {
    setProducts([newProduct,...products]);
  }

  return (
    <>
          <header className="container bg-primary text-white p-3">
              <h1 className="ms-0">Quản lý danh sách sản phẩm</h1>
              <p className="ms-0 mb-0">Giao diện nhập liệu và hiển thị danh sách sản phẩm một cách trực quan rõ ràng</p>
          </header>
          <main className="container bg-light text-dark p-3">
              <div className="row">
                  <div className="col-5">
                      <div className="card h-100">
                          <div className="card-header">
                              <h2>Thêm sản phẩm mới</h2>
                              <p>Nhập đày đủ thông tin để thêm sản phẩm vào danh sách</p>
                          </div>
                          <div className="card-body">
                              <ProductForm onAdd={handleAdd}/>
                          </div>
                      </div>
                  </div>
                  <div className="col-7">
                      <div className="card h-100">
                          <div className="card-header">
                              <h2>Danh sách sản phẩm</h2>
                              <p>Danh sách sản phẩm mẫu được hiển thị từ dữ liệu hệ thống</p>
                          </div>
                          <div className="card-body">
                              <ProductTable products={products}/>
                          </div>
                      </div>
                  </div>
              </div>
          </main>
    </>
  )
}

export default App
