// CW-06: Ibrahim Mackey, CSC 4370 Section 002, CRN 82835
// Written with AI assistance (Claude).
// Sources: CW-06 Learning Hub; Scotch.io "Learning React: Getting Started and Concepts".
import React, { Component } from 'react';
import HelloWorld from './HelloWorld';
import Counter from './Counter';
import FilteredList from './FilteredList';
import './App.css';

const produce = [
  { name: 'Apple', type: 'Fruit' },
  { name: 'Banana', type: 'Fruit' },
  { name: 'Orange', type: 'Fruit' },
  { name: 'Pineapple', type: 'Fruit' },
  { name: 'Broccoli', type: 'Vegetable' },
  { name: 'Carrot', type: 'Vegetable' },
  { name: 'Spinach', type: 'Vegetable' },
  { name: 'Potato', type: 'Vegetable' }
];

class App extends Component {
  render() {
    return (
      <main className="App">
        <HelloWorld />
        <Counter />
        <FilteredList items={produce} />
        <footer>Ibrahim Mackey · CSC 4370 Section 002 · CRN 82835</footer>
      </main>
    );
  }
}

export default App;
