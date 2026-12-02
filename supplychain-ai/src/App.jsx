import './App.css'

function App()
{
    return(
       <main>
           <h1>SupplyChain AI Dashboard</h1>
           <p>Monitor your inventory and warehouses</p>

           <p>
                <section>
                  <article>
                     <h2>Total products</h2>
                     <p>120</p>
                  </article>

                  <article>
                    <h2>warehouses</h2>
                    <p>4</p>
                  </article>

                  <article>
                    <h2>low Stock Items</h2>
                    <p>8</p>
                  </article>

                  <article>
                     <h2>Pending orders</h2>
                     <p>12</p>
                  </article>
                </section>

            <h2>low Stock Product</h2>
            <table>
                <thead>
                   <tr>
                     <th>Product</th>
                     <th>Warehouse</th>
                     <th>current stock</th>
                     <th>reorder level</th>
                     <th>status</th>
                   </tr>
                </thead>
                  <tbody>
                     <tr>
                      <td>Wireless Mouse</td>
                      <td>chennai warehouse</td>
                      <td>8</td>
                      <td>20</td>
                      <td>low Stock</td>
                     </tr>

                     <tr>
                        <td>printer paper</td>
                        <td>banglore warehouse</td>
                        <td>5</td>
                        <td>15</td>
                        <td>critical</td>
                     </tr>
                  </tbody>
            </table>
           </p>

       </main>
    )
}

export default App