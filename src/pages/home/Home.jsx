import { Link } from 'react-router-dom'

 const Home = ({users}) => {
  return (
    <div>
            {users?.map((user) => {
                return <h1 key={user.id}><Link to={`/product/${user.id}`}>{user.name}</Link></h1>
            })}
    </div>
  )
}

export default Home;