import { startTransition, Suspense, useState } from "react";
import "./App.css";
import { ShowData } from "./components/ShowData";

function App() {
  return (
    <div className="text-center">
      <div>{new Date().toISOString()}</div>
      <Counter />
    </div>
  );
}

function Counter() {
  const [counter, setCounter] = useState(0);
  console.log("Counter render: ", counter);
  return (
    <div className="text-center">
      <div>Suspenseの外：{new Date().toISOString()}</div>
      <h1 className="text-2xl">React App!</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <div>Suspenseの中：{new Date().toISOString()}</div>
        <ShowData dataKey={counter} />
      </Suspense>
      <div>Outside counter: {counter}</div>
      <p>
        {/* {(() => {
          console.log("render");
        })()} */}
        <button
          className="border p-1"
          onClick={() => {
            // console.log("startTransition", counter);
            startTransition(() => {
              // Suspendしてる間はrenderが遅延
              // ボタンのDOM要素のclick handler関数が更新されていない
              // 結果的にcounterは古い値のまま
              setCounter((c) => c + 1);
              // setCounter((c) => {
              //   // console.log("c: ", c);
              //   return c + 1;
              // });
            });
          }}
        >
          Counter is {counter}
        </button>
      </p>
    </div>
  );
}

export default App;
