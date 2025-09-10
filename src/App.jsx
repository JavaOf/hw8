import { Link, Route, Routes, useSearchParams } from "react-router-dom";
import { Suspense, lazy, useEffect, useState } from "react";
const Home = lazy(() => import('./pages/home/Home'));
const Product = lazy(() => import('./pages/product/Product'));
const About = lazy(() => import('./pages/about/About'));


function App() {
  const [users, setUsers] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('q') || ''; 

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((response) => setUsers(response))
      .catch((err) => console.log(err));
  }, []);

  const filterUser = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSearch = (e) => {
    setSearchParams({ q: e.target.value });
  };

  return (
    <div>
      <header className="header">
        <Link to={"/"}>Home</Link>
        <Link to={"/about"}>About</Link>

        <input
          type="text"
          placeholder="Искать"
          value={search}
          onChange={handleSearch}
        />
      </header>
      <Suspense fallback={<div>
        загрузка................
      </div>}>
        <Routes>
          <Route path="/" element={<Home users={filterUser} />} />
          <Route path="/about" element={<About />} />
          <Route path="/product/:id" element={<Product />} />
        </Routes>
      </Suspense>
    </div>
  );
}

export default App;
