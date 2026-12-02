function AiAssistant()
{
      return  (
            <div className="ai-page">
               <div className="page-heading">
                  <h1>AI Assistant</h1>
                  <button type="button">Run Inventory Analysis</button>
               </div>

               <article>
                  <h2>Low Stock Alert</h2>
                  <p>
                  Wireless Mouse has only 8 units left. Recommended reorder quantity:
                  30 units.
                  </p>
               </article>

               <article>
                  <h2>Demand Forecast</h2>
                  <p>
                  Printer Paper demand is expected to increase by 20% next month.
                  </p>
               </article>

               <article>
                  <h2>Suggested Purchase Order</h2>
                  <p>
                  Create a draft purchase order for Tech Supplies Pvt Ltd to replenish
                  low-stock electronic items.
                  </p>
               </article>
            </div>
    )
}

export default AiAssistant
