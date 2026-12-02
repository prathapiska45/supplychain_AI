function Suppliers()
{
     return (
            <div className="suppliers-page">
               <div className="page-heading">
                  <h1>Suppliers</h1>
                  <button type="button">+ Add Supplier</button>
               </div>

               <table>
                  <thead>
                  <tr>
                     <th>Supplier Name</th>
                     <th>Contact Person</th>
                     <th>Email</th>
                     <th>Phone</th>
                     <th>Status</th>
                  </tr>
                  </thead>

                  <tbody>
                  <tr>
                     <td>Tech Supplies Pvt Ltd</td>
                     <td>Rahul Verma</td>
                     <td>rahul@techsupplies.com</td>
                     <td>9876543210</td>
                     <td>Active</td>
                  </tr>

                  <tr>
                     <td>Office Essentials</td>
                     <td>Neha Patel</td>
                     <td>neha@officeessentials.com</td>
                     <td>9123456780</td>
                     <td>Active</td>
                  </tr>
                  </tbody>
               </table>
            </div>
     )
}

export default Suppliers