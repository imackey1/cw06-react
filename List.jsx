import React, { Component } from 'react';

class List extends Component {
  render() {
    return (
      <ul className="produce-list">
        {this.props.items.map(item => (
          // Produce names are unique, so the name is a stable key.
          <li key={item.name}>{item.name}</li>
        ))}
      </ul>
    );
  }
}

export default List;
