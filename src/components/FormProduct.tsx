import React, { Component } from 'react'

interface Product{
    id: string;
    name: string;
    price: number;
    quantity: number
}

export default class FormProduct extends Component<object,Product> {
    constructor(props:object){
        super(props);
        this.state = {
            id: "",
            name: "",
            price: 0,
            quantity: 0,
        }
    }

    handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
      const {name, value} = event.target
        this.setState({
            ...this.state, [name]: name === "price" || name === "quantity" ? Number(value) : value
        });
    }

    handleSubmit = (event: React.FormEvent) => {
      event.preventDefault();
      console.log(this.state);
      
    }
  render() {
    return (
      <div>
        <form onSubmit={this.handleSubmit} action="">
            <h1>Thêm sản phẩm mới</h1>
            <label htmlFor="">Mã sản phẩm</label>
            <br />
            <input type="text" name='id' value={this.state.id} onChange={this.handleInput} placeholder='SP001'/>
            <br />
            <label htmlFor="">Tên sản phẩm</label>
            <br />
            <input type="text" name='name' value={this.state.name} onChange={this.handleInput}/>
            <br />
            <label htmlFor="">Giá</label>
            <br />
            <input type="text" name='price' value={this.state.price} onChange={this.handleInput} />
            <br />
            <label htmlFor="">Số lượng</label>
            <br />
            <input type="number" name='quantity' value={this.state.quantity} onChange={this.handleInput} />
            <br />
            <button type='submit'>Đăng ký</button>
        </form>
      </div>
    )
  }
}
