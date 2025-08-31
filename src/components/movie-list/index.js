import React, { use, useEffect, useState }  from "react";
import "./index.css";

function MovieList() {

  const [year,setYear]=useState();
  const [data,setData]=useState([]);
  const [message,setMessage]=useState("");

  const url=`https://jsonmock.hackerrank.com/api/moviesdata?Year=${year}`
  const  getData =async()=>{
         
       const res=await fetch(url);
       const data=await res.json();
       const movies=data.data;
       setData(movies);

       if(movies.length===0){
          setMessage('No Results Found');
       }
    



  }



  const changeHandler =(e)=>{
     setYear(e.target.value);
  }
  

  return (
    <div className="layout-column align-items-center mt-50">
      <section className="layout-row align-items-center justify-content-center">
        <input type="number" className="large" value={year} onChange={changeHandler} placeholder="Enter Year eg 2015" data-testid="app-input"/>
        <button onClick={getData} className="" data-testid="submit-button">Search</button>
      </section>

    
      {message && <div className="mt-50 slide-up-fade-in" data-testid="no-result">{message}</div> }

      {
          <ul className="mt-50 styled" data-testid="movieList">
          { data &&
              data.map((movie ,index)=>{
                  return (
                       <li key={index}  className="slide-up-fade-in py-10">{movie.Title}</li>
                  )
              })
          }
       </ul> 
       }


         
      
      

 
    </div>
  );
}

export default MovieList