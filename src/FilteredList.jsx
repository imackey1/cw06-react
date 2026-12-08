import React, { Component } from 'react';
import { DropdownButton, MenuItem } from 'react-bootstrap';
import List from './List';

// Dropdown labels differ from the data values ("Vegetables" vs "Vegetable").
const TYPE_LABELS = { All: 'All', Fruit: 'Fruit', Vegetable: 'Vegetables' };

class FilteredList extends Component {
  constructor(props) {
    super(props);
    this.state = { search: '', type: 'All' };
  }

  onSearch = event => {
    this.setState({ search: event.target.value });
  };

  // eventKey is the chosen data value: "Fruit", "Vegetable" or "All".
  onFilter = type => {
    this.setState({ type });
  };

  // An item shows only if it matches BOTH the search text AND the type.
  filterItem = item => {
    const query = this.state.search.trim().toLowerCase();
    // includes() is a literal match, so characters like "[" are safe.
    const matchesSearch = item.name.toLowerCase().includes(query);
    const matchesType = this.state.type === 'All' || item.type === this.state.type;
    return matchesSearch && matchesType;
  };

  render() {
    const visible = this.props.items.filter(this.filterItem);
    const typeLabel = TYPE_LABELS[this.state.type];

    return (
      <section className="card" aria-labelledby="produce-title">
        <h2 id="produce-title">Produce Finder</h2>

        <div className="filters">
          <div className="search-field">
            <label htmlFor="produce-search">Search by name</label>
            <input
              id="produce-search"
              type="text"
              placeholder="Try &quot;app&quot;"
              value={this.state.search}
              onChange={this.onSearch}
            />
          </div>
          <DropdownButton id="type-filter" title={`Type: ${typeLabel}`} onSelect={this.onFilter}>
            <MenuItem eventKey="Fruit" active={this.state.type === 'Fruit'}>Fruit</MenuItem>
            <MenuItem eventKey="Vegetable" active={this.state.type === 'Vegetable'}>Vegetables</MenuItem>
            <MenuItem eventKey="All" active={this.state.type === 'All'}>All</MenuItem>
          </DropdownButton>
        </div>

        <p className="status" role="status">
          {visible.length === 0
            ? 'No produce matches your filters.'
            : `Showing ${visible.length} of ${this.props.items.length} items`}
        </p>

        <List items={visible} />
      </section>
    );
  }
}

export default FilteredList;
