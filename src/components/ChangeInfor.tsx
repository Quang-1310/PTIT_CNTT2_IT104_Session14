import React, { Component } from 'react'

interface StateType{
    name: string;
}

export default class ChangeInfor extends Component<object, StateType> {
    constructor(props: object){
        super(props);
        this.state = {
            name: "Rikkei Academy",
        }
    }

     handleClick = () => {
        this.setState({
            name: "Rikkei Soft",
        })
    }

  render() {
    return (
      <div>
        <h1>Company: {this.state.name}</h1>
        <button onClick={this.handleClick}>Change state</button>
      </div>
    )
  }
}
