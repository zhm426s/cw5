import React, { Component } from 'react';

class List extends Component {
    render() {
        const listItems = this.props.items.map(item =>
            <li key = {item.name}>{item.name}</li>);
        return <ul>{listItems}</ul>
    }
}

export default List;