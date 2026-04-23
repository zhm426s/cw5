import React, { Component } from 'react';
import List from './List';
import DropdownButton from 'react-bootstrap/DropdownButton';
import Dropdown from 'react-bootstrap/Dropdown';

class FilteredList extends Component {
    constructor(){
        super();
        this.state = {
            search: "",
            type: "All"
        }
    }

    onSearch = (e) => {
        this.setState({search: e});
    }

    onFilter = (eventKey) => {
        this.setState({type: eventKey});
    }

    filterItem = (item) => {
        const matchesSearch = item.name
            .toLowerCase()
            .search(this.state.search) !== -1;
        const matchesType = this.state.type === "All" || item.type === this.state.type;
        return matchesSearch && matchesType;
    }

    render() {
        return (
            <div>
                <input class="space" type="text" onChange={e => this.onSearch(e.target.value)} />
                <DropdownButton class="space dropdown" title="Filter" onSelect={this.onFilter}>
                    <Dropdown.Item eventKey="All" as="button">All</Dropdown.Item>
                    <Dropdown.Item eventKey="Fruit" as="button">Fruit</Dropdown.Item>
                    <Dropdown.Item eventKey="Vegetable" as="button">Vegetable</Dropdown.Item>
                </DropdownButton>
                <List items={this.props.items.filter(item => this.filterItem(item))}></List>
            </div>
        )
    }
}

export default FilteredList;