import { NavLink, useLoaderData, useRouteLoaderData } from 'react-router'

const Home = () => {
  const {currentUser} = useRouteLoaderData('root-user')
  const data = useLoaderData()
  return (
    <div>
      <h1>Welcome, {currentUser.name}</h1>

      {JSON.stringify(data)}

      <NavLink to="/about" className="btn btn-primary">
        GO TO ABOUT PAGE
      </NavLink>
    </div>
  )
}

export default Home
