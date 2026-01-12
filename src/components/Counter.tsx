import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../state/store';
import {
  decrement,
  increment,
  incrementByAmount,
  incrementAsync
} from '../state/counter/counterSlice';

const Counter = () => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch<AppDispatch>();
  const [amount, setAmount] = useState(1);

  return (
    <div>
      <h2>{count}</h2>
      <div>
        <button onClick={() => dispatch(increment())}>+1</button>
        <button onClick={() => dispatch(decrement())}>-1</button>
      </div>

      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
      />

      <div>
        <button onClick={() => dispatch(incrementByAmount(amount))}>Add Amount</button>
        <button onClick={() => dispatch(incrementAsync(amount))}>Add Async</button>
      </div>
    </div>
  );
};

export default Counter;
