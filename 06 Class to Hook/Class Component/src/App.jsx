import React, { Component } from "react";
import "./App.css";

class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
      step: 1,
    };
  }

  increment = () => {
    this.setState({
      count: this.state.count + this.state.step,
    });
  };

  decrement = () => {
    this.setState({
      count: Math.max(0, this.state.count - this.state.step),
    });
  };

  reset = () => {
    this.setState({
      count: 0,
      step: 1,
    });
  };

  double = () => {
    this.setState({
      count: this.state.count * 2,
    });
  };

  handleStepChange = (e) => {
    this.setState({
      step: Number(e.target.value) || 1,
    });
  };

  render() {
    return (
      <div className="whole">
        <h2>Counter</h2>

        <label>
          Count:
          <input type="number" value={this.state.count} readOnly />
        </label>

        <br />

        <label>
          Step:
          <input
            type="number"
            value={this.state.step}
            onChange={this.handleStepChange}
          />
        </label>

        <div className="btn_container">
          <div className="btn" onClick={this.increment}>
            +
          </div>
          <div className="btn" onClick={this.decrement}>
            -
          </div>
          <div className="btn" onClick={this.double}>
            Double
          </div>
          <div className="btn" onClick={this.reset}>
            Reset
          </div>
        </div>
      </div>
    );
  }
}

export default Counter;
