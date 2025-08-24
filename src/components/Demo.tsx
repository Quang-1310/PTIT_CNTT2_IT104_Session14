import React, { Component } from 'react'

interface StateType{
  name: string;
  email: string;
}

export default class Demo extends Component<object, StateType> {

  constructor(props:object){
    super(props);
    this.state = {
      name: "",
      email: ""
    }
  }

    submitForm = (event: React.FormEvent) => {
        event.preventDefault()
        console.log("Form submited");
        console.log(this.state);
    }
    handleInput = (event:React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = event.target;
      this.setState({
        ...this.state, 
        [name]: value
      });
    };

  render() {
    return (
        <form onSubmit={this.submitForm}>
            <input type="text" name='name' placeholder='name' value={this.state.name} onChange={this.handleInput}/>
            <input type="email" name='email' placeholder='email' value={this.state.email} onChange={this.handleInput}/>
            <button type='submit'>Submit</button>
        </form>
    )
  }
}
