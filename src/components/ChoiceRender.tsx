import React, { Component } from 'react'

interface Render{
    render: string;
    selected:string
}

export default class ChoiceRender extends Component<object, Render> {
    constructor(props: object){
        super(props);
        this.state = {
            render: "",
            selected: ""
        }
    }

    handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({
            selected: event.target.value
        })
    }

    handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        this.setState({
            render: this.state.selected
        })
    }

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <h1>Giới tính : {this.state.render}</h1>
        <input name='render' value='Nam' type="radio" onChange={this.handleInput}/>
        <label htmlFor="">Nam</label>
        <br />
        <input name='render' value='Nữ' type="radio" onChange={this.handleInput} />
        <label htmlFor="">Nữ</label>
        <br />
        <input name='render' value='Khác' type="radio" onChange={this.handleInput} />
        <label htmlFor="">Khác</label>
        <br />
        <button type='submit'>Submit</button>
      </form>
    )
  }
}
