import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';

const Product = () => {
  const navigate = useNavigate();
  const params = useParams();
  const [data, setData] = useState({});

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${params.id}`)
      .then((res) => res.json())
      .then((response) => {
        setData(response);
      })
      .catch((err) => console.log(err));
  }, [params.id]);

  return (
    <div>
      <h2>{data.name}</h2>
      <h2>{data.email}</h2>
      <button onClick={() => navigate(-1)}>go back</button>
    </div>
  )
}
export default Product;