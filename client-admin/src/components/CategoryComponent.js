import axios from 'axios';
import React, { Component } from 'react';
import MyContext from '../contexts/MyContext';
import CategoryDetail from './CategoryDetailComponent';

class Category extends Component {
  static contextType = MyContext;

  constructor(props) {
    super(props);
    this.state = {
      categories: [],
      itemSelected: null
    };
  }

  render() {
    const cates = this.state.categories.map((item) => {
      return (
        <tr
          key={item._id}
          className="datatable"
          onClick={() => this.trItemClick(item)}
        >
          <td>{item._id}</td>
          <td>{item.name}</td>
        </tr>
      );
    });

    return (
      <div className="align-center">
        <table className="datatable" border="1">
          <caption>CATEGORY LIST</caption>
          <tbody>
            <tr className="datatable">
              <th>ID</th>
              <th>Name</th>
            </tr>
            {cates}
          </tbody>
        </table>

        <CategoryDetail
          item={this.state.itemSelected}
          updateCategories={this.updateCategories}
        />
      </div>
    );
  }

  updateCategories = (categories) => {
    this.setState({ categories: categories });
  };

  componentDidMount() {
    this.apiGetCategories();
  }

  trItemClick(item) {
    this.setState({ itemSelected: item });
  }

  apiGetCategories() {
    const config = {
      headers: {
        'x-access-token': this.context.token
      }
    };

    axios.get('/api/admin/categories', config).then((res) => {
      const result = res.data;
      this.setState({
        categories: result
      });
    });
  }
}

export default Category;