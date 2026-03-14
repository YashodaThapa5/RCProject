import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React, { useState } from 'react'

const Events = () => {

  const[category, setCategory] = useState("")

  console.log(category)

  // fetching events data from backend
  const {data} = useQuery({
    queryKey: ["events"],
    queryFn: async () => {
      const response = await axios.get("http://127.0.0.1:8000/admin/events/");
      return response.data;
    },
    onSuccess: (data) => {
      console.log(data);
    },
    onError: (error) => {
      console.error("Error fetching events:", error);
    },
  })
  return (
  <div className="container my-20">
    {/* top */}
    <div className="flex justify-between items-center">
      <h2 className="text-3xl font-semibold text-slate-800">Shop</h2>

      <div>
        <label htmlFor="category">Filter By Category:</label>
        <select onChange={e=>setCategory(e.target.value)} name="category" id="category">
          <option value="">All</option>
          {category?.map((cat) => (
            <option key={cat.id} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  </div>
);
  
}

export default Events