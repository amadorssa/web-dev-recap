import './styles.css'
import customers from './customers.json'

function App() {
  return (
    <>
      <form className='form'> 
        <div className="field-group">
          <label>Nombre</label>
          <input
            type="text"
            name="name"
            className="input"
          />
        </div>

        <div className="field-group">
          <label>Apellido</label>
          <input
            type="text"
            name="lastName"
            className="input"
          />
        </div>
        
        <div className="field-group">
          <label>Correo</label>
          <input
            type="email"
            name="email"
            className="input"
          />
        </div>

        <div className="field-group">
          <label>Teléfono</label>
          <input
            type="tel"
            name="phone"
            className="input"
          />
        </div>
      
        <button
          type="submit"
          className="button"
        >
          Guardar Usuario
        </button>
      </form>
    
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
