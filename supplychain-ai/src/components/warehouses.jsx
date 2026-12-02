function Warehouses()
{
     return  (
       <div className="warehouses-page">
          <div className="page-heading">
              <h1>Warehouses</h1>
              <button type="button"> + Add Warehouse</button>
          </div>
             <table>
                 <thead>
                     <tr>
                         <th>Warehouse Name</th>
                           <th>Location</th>
                           <th>Total Products</th>
                           <th>Manager</th>
                           <th>Status</th>
                     </tr>
                 </thead>
                 
                  <tbody>
                  <tr>
                     <td>Chennai Warehouse</td>
                     <td>Chennai</td>
                     <td>75</td>
                     <td>Arun Kumar</td>
                     <td>Active</td>
                  </tr>

                  <tr>
                     <td>Bangalore Warehouse</td>
                     <td>Bangalore</td>
                     <td>45</td>
                     <td>Priya Sharma</td>
                     <td>Active</td>
                  </tr>
                  </tbody>
                  
             </table>
       </div>
   )
}

export default Warehouses
