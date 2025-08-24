import React, { Component } from 'react'

interface Student{
    name: string;
    email: string;
    passWord: string;
    phone: string;
}

export default class SignUp extends Component<object, Student> {
    constructor(props: object){
        super(props)
        this.state = {
            name: "",
            email: "",
            passWord: "",
            phone: ""
        }
    }

    validate = (): boolean => {
        const {name, email, passWord, phone} = this.state;
        if(name.length === 0){
            return false;
        }
        if(email.length === 0){
            return false;
        }
        if(passWord.length === 0){
            return false;
        }
        if(phone.length === 0){
            return false;
        }
        return true;
    }

    isDuplicate = (email: string): boolean => {
        const datastudent = localStorage.getItem("students");
        if(!datastudent){
            return false
        }
        const students = JSON.parse(datastudent);
        return students.some((element: Student) => element.email === email);
    }

    handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = event.target;
        this.setState({
            ...this.state,
            [name]: value
        })
    }

    handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        const newStudent = {
            name: this.state.name,
            email: this.state.email,
            password: this.state.passWord,
            phone: this.state.phone
        }
        if(!this.validate()){
            console.log("Tên sinh viên, Email, Mật khẩu hoặc Số điện thoại không được để trống");
            return;
        }
        if(this.isDuplicate(this.state.email)){
            console.log(`Email không được phép trùng`);
            return
        }
        const students = JSON.parse(localStorage.getItem('students') || '[]')
        students.push(newStudent)
        localStorage.setItem('students', JSON.stringify(students))
        this.setState({
            name:``,
            email:``,
            passWord:``,
            phone:``
        })

        console.log(`Đăng ký tài khoản thành công`);
        }
  render() {
    return (
      <div>
        <form onSubmit={this.handleSubmit} action="">
            <h1>Đăng ký tài khoản</h1>
            <label htmlFor="">Tên sinh viên </label>
            <br />
            <input type="text" name="name" value={this.state.name} onChange={this.handleInput}/>
            <br />
            <label htmlFor="">Email </label>
            <br />
            <input type="email" name="email" value={this.state.email} onChange={this.handleInput} />
            <br />
            <label htmlFor="">Mật khẩu </label>
            <br />
            <input type="password" name="passWord" value={this.state.passWord} onChange={this.handleInput} />
            <br />
            <label htmlFor="">Số điện thoại </label>
            <br />
            <input type="text" name="phone" value={this.state.phone} onChange={this.handleInput} />
            <br />
            <button>Đăng ký</button>
        </form>
      </div>
    )
  }
}
