import React, { Component } from 'react'

interface StateType{
    userName: string;
}

export default class Notification01 extends Component<object, StateType> {
    constructor(props:object){
        super(props)
        this.state = {
            userName: "Quang",
        }
    }
  render() {
    return (
        <div>
            <h1>User name: {this.state.userName}</h1>
        </div>
    )
  }
    componentDidMount() {
        console.log("Component đã được mount");
        
    }
}
