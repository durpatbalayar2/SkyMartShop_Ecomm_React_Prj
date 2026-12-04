import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { store } from "../app/store";
import { changeByValue, decrement, increment } from "../features/counterSlice";

function Pratise() {
  let { count } = useSelector((store) => store.counter);

  let dispatch = useDispatch();

  const [inpValue, setInpValue] = useState(0);

  return (
    <div>
      <h1>Count:{count}</h1>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
      <br /> <br />
      <input
        onChange={(e) => setInpValue(e.target.value)}
        type="text"
        placeholder="enter value"
      />
      <button onClick={() => dispatch(changeByValue(Number(inpValue)))}>
        Add Value
      </button>
    </div>
  );
}

export default Pratise;
