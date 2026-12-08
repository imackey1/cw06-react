import React, { Component } from 'react';

class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  incrementCount = () => {
    // Functional form: always builds on the latest pending state.
    this.setState(previous => ({ count: previous.count + 1 }));
  };

  render() {
    return (
      <section className="card" aria-labelledby="counter-title">
        <h2 id="counter-title">Counter</h2>
        <p className="count" aria-live="polite">Count: {this.state.count}</p>
        <button type="button" className="primary-button" onClick={this.incrementCount}>
          Increment
        </button>
      </section>
    );
  }
}

export default Counter;
