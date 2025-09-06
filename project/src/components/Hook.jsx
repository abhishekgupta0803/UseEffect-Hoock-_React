import React from "react";
import { useEffect, useState } from "react";

function Hook() {
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(1);

  //varation 1
  // useEffect(()=>{
  // alert("i will run on each render");
  // })

  //varation 2
  // useEffect(()=>{
  // alert("i will run on only 1st render");
  // },[])

  //varation 3
  // useEffect(()=>{
  //  alert("i will run everytime when count is updated");
  // },[count])

  //varation 4

  //varation 5
  //  useEffect(()=>{
  //   alert("i will run multiple everytime when count is updated");
  //  },[count,total])

  //varation 6
  // useEffect(()=>{
  // alert("Count is updated")
  // return ()=>{
  // alert("Count is unmount from ui")
  // }
  // },[count])

  function countInc() {
    setCount(count + 1);
  }

  function countIncTotal() {
    setTotal(total + 1);
  }
  return (
    <div>
      <button onClick={countInc}>Click me</button>
      <p>Count is : {count}</p>
      <button onClick={countIncTotal}>Click me</button>
      <p>Total is : {total}</p>
    </div>
  );
}

export default Hook;
