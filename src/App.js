import React from "react";
import { useState } from "react";
import "./index.css";

const DAY_IN_MILLISECONDS = 86400000;

export default function App() {
  return (
    <div className="container">
      <DateCounter />
    </div>
  );
}

function DateCounter() {
  const now = new Date();
  const newDate = new Date(now).setHours(0, 0, 0, 0);

  const [step, setStep] = useState(1);
  const [count, setCount] = useState(0);
  const [date, setDate] = useState(newDate + count * DAY_IN_MILLISECONDS);

  return (
    <div>
      <h1>Date Counter</h1>
      <Step callback={setStep} state={step} increment={1} type={"step"} />
      <Step callback={setCount} state={count} increment={step} type={"count"} setDate={setDate} date={newDate} />
      <Display date={date} count={count} />
    </div>
  );
}

function Step({ date, increment, state, callback, setDate, type }) {
  const newDate = date;
  let newValue;

  const increase = () => {
    newValue = state + increment;
    callback(newValue);

    if (setDate) setDate(newDate + newValue * DAY_IN_MILLISECONDS);
  };

  const decrease = () => {
    newValue = state - increment;
    callback(newValue);

    if (setDate) setDate(newDate + newValue * DAY_IN_MILLISECONDS);
  };

  return (
    <div className="component">
      <label className="component-label">{type + " size"}</label>
      <div className="step-component">
        <div className="button-group">
          <button className="btn" onClick={decrease}>
            −
          </button>
          <button className="btn" onClick={increase}>
            +
          </button>
        </div>
        <div className="display-value step-value">{state}</div>
      </div>
    </div>
  );
}

function Display({ date, count }) {
  const formattedDate = new Intl.DateTimeFormat("en-GB", { dateStyle: "full" }).format(date);
  const time = count > 0 ? "From" : "Ago";

  return (
    <div className="component">
      <label className="component-label">Date Result</label>
      <div className="display-component">
        <div className="display-text">{count !== 0 ? `${Math.abs(count)} Days ${time} ${count > 0 ? "today is" : "was"}` : "Today is"}</div>
        <div className="display-subtext">{formattedDate}</div>
      </div>
    </div>
  );
}
