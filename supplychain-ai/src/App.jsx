import './App.css'
import { useState } from 'react'

function App()
{

    const [activePage, setActivePage]=useState('Dashboard')

    return(
<div className="app-layout">
        <aside>
             <h2>SupplyChain AI</h2>

              <nav>
                  <p className={activePage==='Dashboard'? 'active' : ''} onclick={()=>setActivePage('Dashboard')}>Dashboard</p>                  
                  <p className={activePage === 'Products' ? 'active' : ''} onClick={() => setActivePage('Products')}>Products</p>
                  <p className={activePage === 'Warehouses' ? 'active' : ''} onClick={() => setActivePage('Warehouses')}>Warehouses</p>
                  <p className={activePage === 'Suppliers' ? 'active' : ''} onClick={() => setActivePage('Suppliers')}>Suppliers </p>
                  <p className={activePage === 'Purchase Orders' ? 'active' : ''}onClick={() => setActivePage('Purchase Orders')}>Purchase Orders</p>
                  <p className={activePage === 'AI Assistant' ? 'active' : ''} onClick={() => setActivePage('AI Assistant')} > AI Assistant</p>  
              </nav>
        </aside>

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
  </div>
    )
}

export default App