import React, { Component } from 'react'

interface Account{
    email: string;
    password: string;
}

export default class SignIn extends Component<object, Account> {
    constructor(props: object){
        super(props)
        this.state = {
            email: "",
            password: ""
        }
    }

    validate = (): boolean => {
        const {email, password} = this.state;
        if(email.length === 0){
            return false;
        }
        if(password.length === 0){
            return false;
        }
        return true;
    }

    checkAccount = (email: string, password: string): boolean => {
        const dataStudent = localStorage.getItem("students");
        if(!dataStudent){
            return false
        }
        const students = JSON.parse(dataStudent);
        return students.some((acc: Account) => acc.email === email && acc.password === password);
    }

    handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = event.target;
        this.setState({
            ...this.state,
            [name]: value
        })
    }

    handleSubmit = (event: React.FormEvent) => {
        event.preventDefault()
        if(!this.validate()){
            console.log("Email hoặc mật khẩu không được để trống");
            return;
        }
        if(!this.checkAccount(this.state.email, this.state.password)){
            console.log("Đăng nhập thất bại");
            return;
        }
        this.setState({
            email:``,
            password:``,
        })
        console.log(`Đăng nhập tài khoản thành công`);
        
    }

  render() {
    return (
      <div>
        <form onSubmit={this.handleSubmit} action="">
            <h1>Đăng nhập tài khoản</h1>
            <label htmlFor="">Email</label>
            <br />
            <input name='email' type="text" value={this.state.email} onChange={this.handleInput}/>
            <br />
            <label htmlFor="">Mật khẩu</label>
            <br />
            <input name='password' type="password" value={this.state.password} onChange={this.handleInput} />
            <br />
            <button>Đăng nhập</button>
        </form>
      </div>
    )
  }
}
