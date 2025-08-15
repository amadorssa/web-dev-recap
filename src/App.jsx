import './styles.css'
import customers from './customers.json'

function App() {
  return (
    <>
      <h1 className='header'>
        Customer orders
      </h1>

      <div className='orders'>
        {customers.map((customer) => (
        <div className='card' key={customer.id}>
            <div className='card-title'> 
              {customer.name} {customer.lastName}
            </div>
            
            <div className='metrics'>
              <div className='flex-row'>
                <span className='label'>Orders</span>
                <span className='number'>{customer.orders}</span>
              </div>
              
              <div className='flex-row'>
                <span className='label'>Loyalty points</span>
                <span className='number'>{customer.loyaltyPoints}</span>  
              </div>
            </div>
            
            <div className='flex-column'>
              <span className='label'>email</span>
              <span className='value'>{customer.email}</span>
            
              <span className='label'>phone</span>
              <span className='value'>{customer.phone}</span>
            </div>
          </div>
        ))}         
      </div>
    </>
  )
}

export default App
