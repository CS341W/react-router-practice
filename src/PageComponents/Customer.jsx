import { useLocation } from "react-router-dom"

const Customer = () => {
  const location = useLocation()
  const { user } = location.state || {}

  return (
    <div>
      <h1>User Information</h1>
      {user ? (
        <p>
          {user.name} (ID: {user.id})
        </p>
      ) : (
        <p>No user data passed.</p>
      )}
    </div>
  )
}

export default Customer
