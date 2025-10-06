// import {Component} from "react";



// export default class ShopItemClass extends Component {
//   constructor(props){
//     super(props);
//     this.item = props.item;
//   }

//   render() {
//     return (
//   <div className="main-content">
//     <h2>{this.item.brand}</h2>
//     <h1>{this.item.title}</h1>
//     <h3>{this.item.description}</h3>
//   <div className="description">
//     {this.item.descriptionFull}
//   </div>
//   <div className="highlight-window mobile"><div className="highlight-overlay"></div></div>
//   <div className="divider"></div>
//   <div className="purchase-info">
//     <div className="price">{this.item.currency + this.item.price.toFixed(2)}</div>
//     <button>Добавить в корзину</button>
//   </div>
// </div>

//   )}
// }


import React, { Component } from 'react';

class ShopItemClass extends Component {
  render() {
    const { item } = this.props;
    const { brand, title, description, descriptionFull, price, currency } = item;

    const formattedPrice = `${currency}${price.toFixed(2)}`;

    return (
      <div className="main-content">
        <h2>{brand}</h2>
        <h1>{title}</h1>
        <h3>{description}</h3>
        <div className="description">
          {descriptionFull}
        </div>
        <div className="highlight-window mobile">
          <div className="highlight-overlay"></div>
        </div>
        <div className="divider"></div>
        <div className="purchase-info">
          <div className="price">{formattedPrice}</div>
          <button>Добавить в корзину</button>
        </div>
      </div>
    );
  }
}

export default ShopItemClass;