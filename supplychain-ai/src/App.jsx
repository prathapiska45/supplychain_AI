import './App.css'
import { useState } from 'react'
import Sidebar from './components/sidebar'
import Dashboard from './components/dashboard'
import Products from './components/products'
import Warehouses from './components/warehouses'
import Suppliers from './components/suppliers'
import PurchaseOrders from './components/purchaseorders'
import AiAssistant from './components/aiassistant'


function App()
{

    const [activePage, setActivePage]=useState('Dashboard')

    return(
<div className="app-layout">
         <Sidebar activePage={activePage} setActivePage={setActivePage}/>

       <main>
         
   {activePage=== 'Dashboard' && <Dashboard/>}

   {activePage === 'Products' &&  <Products/>}

   {activePage==='Warehouses' && <Warehouses/> }

   {activePage === 'Suppliers' && <Suppliers/> }

   {activePage === 'Purchase Orders' && <PurchaseOrders/>}

   {activePage === 'AI Assistant' && <AiAssistant/>}

      </main>
  </div>
    )
   }

export default App