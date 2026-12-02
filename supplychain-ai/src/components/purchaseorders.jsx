function PurchaseOrders()
{
     return  (
            <div className="purchase-orders-page">
               <div className="page-heading">
                  <h1>Purchase Orders</h1>
                  <button type="button">+ Create Purchase Order</button>
               </div>

               <table>
                  <thead>
                  <tr>
                     <th>Order ID</th>
                     <th>Supplier</th>
                     <th>Order Date</th>
                     <th>Total Amount</th>
                     <th>Status</th>
                  </tr>
                  </thead>

                  <tbody>
                  <tr>
                     <td>PO-1001</td>
                     <td>Tech Supplies Pvt Ltd</td>
                     <td>02 Dec 2026</td>
                     <td>₹25,000</td>
                     <td>Pending</td>
                  </tr>

                  <tr>
                     <td>PO-1002</td>
                     <td>Office Essentials</td>
                     <td>01 Dec 2026</td>
                     <td>₹12,500</td>
                     <td>Approved</td>
                  </tr>
                  </tbody>
               </table>
            </div>
    )
}

export default PurchaseOrders
