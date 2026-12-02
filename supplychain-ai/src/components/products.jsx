function Products()
{
    return  (
    <div className="products-page">
      <div className="page-heading">
        <h1>Products</h1>
        <button type="button">+ Add Product</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Product Name</th>
            <th>SKU</th>
            <th>Category</th>
            <th>Stock</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Wireless Mouse</td>
            <td>WM-101</td>
            <td>Electronics</td>
            <td>8</td>
            <td>Low Stock</td>
          </tr>

          <tr>
            <td>Printer Paper</td>
            <td>PP-202</td>
            <td>Office Supplies</td>
            <td>5</td>
            <td>Critical</td>
          </tr>
        </tbody>
      </table>
    </div>
   )
}

export default Products
