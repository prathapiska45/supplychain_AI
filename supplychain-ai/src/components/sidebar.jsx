function Sidebar({ activePage , setActivePage})
{
    return (
<aside>
             <h2>SupplyChain AI</h2>

              <nav>
                  <p className={activePage==='Dashboard'? 'active' : ''} onClick={()=>setActivePage('Dashboard')}>Dashboard</p>                  
                  <p className={activePage === 'Products' ? 'active' : ''} onClick={() => setActivePage('Products')}>Products</p>
                  <p className={activePage === 'Warehouses' ? 'active' : ''} onClick={() => setActivePage('Warehouses')}>Warehouses</p>
                  <p className={activePage === 'Suppliers' ? 'active' : ''} onClick={() => setActivePage('Suppliers')}>Suppliers </p>
                  <p className={activePage === 'Purchase Orders' ? 'active' : ''}onClick={() => setActivePage('Purchase Orders')}>Purchase Orders</p>
                  <p className={activePage === 'AI Assistant' ? 'active' : ''} onClick={() => setActivePage('AI Assistant')} > AI Assistant</p>  
              </nav>
        </aside>
    )
}

export default Sidebar