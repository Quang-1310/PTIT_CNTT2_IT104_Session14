import React, { Component } from 'react'

interface StateType{
    name: string;
}

export default class ChangeInfor extends Component<object, StateType> {
    constructor(props: object){
        super(props);
        this.state = {
            name: "Học code để đi làm",
        }
    }

     handleClick = () => {
        this.setState({
            name: "Rikkei Soft",
        })
    }

    shouldComponentUpdate(): boolean {
        return false;   
    }

  render() {
    return (
      <div>
        <h1>Slogan: {this.state.name}</h1>
        <button onClick={this.handleClick}>Change state</button>
        
      </div>
    )
  }
}
