import axios from "axios";
import "./App.css";
import { useEffect, useState } from "react";
import Cards from "./components/Cards";

function App() {
  const [data, setData] = useState([]);
  const getData = async () => {
    const response = await axios.get(
      "https://picsum.photos/v2/list?page=2&limit=100"
    );

    setData(response.data);
    console.log(data);
  };
useEffect(()=>{
  getData()
},[])
  return (
    <div className="p-10">
      <button
       
        className="bg-teal-600 font-semibold text-3xl px-6 py-4 rounded-2xl active:scale-110"
      >
        Get Data
      </button>
      <div className="p-5 bg-blue-950 mt-5">
        {data.map(function (elem, index) {
          return (
            <div
              key={index}
              className=""
            >
              <Cards download_url={elem.download_url} author={elem.author} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;
