import { useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import ProductForm from './components/ProductForm.jsx'
import ProductTable from './components/ProductTable.jsx'
import data from './data/data.js'

function App() {

  const [products,setProducts] = useState(data.products)
  
  const handleAdd = (newProduct) => {
    setProducts([newProduct,...products]);
  }

  return (
    <div className="d-flex flex-column w-100">
          <Header/>
          <main className="container-fluid bg-light text-dark p-3">
              <div className="row justify-content-center">
                  <div className="col-12 col-md-5 mb-3 mb-md-0">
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
                  <div className="col-12 col-md-7">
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
    </div>
  )
}

export default App
