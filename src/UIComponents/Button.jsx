import { useNavigate } from "react-router-dom"

const Button = () => {
  const navigate = useNavigate()

  const goToCustomerPage = () => {
    const user = { id: 2, name: "Mark Montoya" }
    navigate("/customer", { state: { user } })
  }

  const goBackOnePage = () => {
    navigate(-1)
  }

  return (
    <div>
      <button onClick={goToCustomerPage}>Go to Customer Page</button>
      <button onClick={goBackOnePage}>Go Back One Page</button>
    </div>
  )
}
export default Button
