import axios from 'axios';
import React, { Component } from 'react';
import MyContext from '../contexts/MyContext';
import ProductDetail from './ProductDetailComponent';

class Product extends Component {
  static contextType = MyContext;

  constructor(props) {
    super(props);
    this.state = {
      products: [],
      noPages: 0,
      curPage: 1,
      itemSelected: null
    };
  }

  render() {
    const prods = this.state.products.map((item) => {
      return (
        <tr
          key={item._id}
          className="datatable"
          onClick={() => this.trItemClick(item)}
        >
          <td>{item._id}</td>
          <td>{item.name}</td>
          <td>{item.price}</td>
          <td>{new Date(item.cdate).toLocaleString()}</td>
          <td>{item.category ? item.category.name : ''}</td>
          <td>
            <img
              src={"data:image/jpg;base64," + item.image}
              width="100"
              height="100"
              alt=""
            />
          </td>
        </tr>
      );
    });

    const pagination = Array.from(
      { length: this.state.noPages },
      (_, index) => {
        if (index + 1 === this.state.curPage) {
          return (
            <span key={index}>
              <b>| {index + 1} |</b>
            </span>
          );
        } else {
          return (
            <span
              key={index}
              className="link"
              onClick={() => this.lnkPageClick(index + 1)}
            >
              | {index + 1} |
            </span>
          );
        }
      }
    );

    return (
      <div className="float-left">
        <h2>PRODUCT LIST</h2>

        <table className="datatable" border="1">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Price</th>
              <th>Creation date</th>
              <th>Category</th>
              <th>Image</th>
            </tr>
          </thead>

          <tbody>{prods}</tbody>
        </table>

        <div className="margin">
          {pagination}
        </div>

        <hr />

        <ProductDetail
          item={this.state.itemSelected}
          updateProducts={this.updateProducts}
        />
      </div>
    );
  }

  updateProducts = (products, noPages) => {
    this.setState({
      products: products,
      noPages: noPages
    });
  };

  componentDidMount() {
    this.apiGetProducts(this.state.curPage);
  }

  // Event handlers
  lnkPageClick(index) {
    this.apiGetProducts(index);
  }

  trItemClick(item) {
    this.setState({
      itemSelected: item
    });
  }

  // APIs
  apiGetProducts(page) {
    const config = {
      headers: {
        'x-access-token': this.context.token
      }
    };

    axios
      .get('/api/admin/products?page=' + page, config)
      .then((res) => {
        const result = res.data;

        this.setState({
          products: result.products,
          noPages: result.noPages,
          curPage: result.curPage
        });
      });
  }
}

export default Product;