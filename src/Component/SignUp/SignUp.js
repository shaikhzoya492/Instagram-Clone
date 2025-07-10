import React, { Component } from 'react';
import "./SignUp.css";

class SignUp extends Component {
    constructor(props) {
        super(props);
        this.state = { 
            emailId: null,
            name: null,
            userName: null,
            password: null
        };
    }

    newSignUp = () => {
        // Fixed username & password check
        if (this.state.userName === "admin" && this.state.password === "admin") {
            alert("Sign up successful as admin!");

            // You can store in localStorage or redirect here
            localStorage.setItem("users", JSON.stringify({
                userName: "admin",
                name: this.state.name,
                emailId: this.state.emailId
            }));

            window.location.reload();
        } else {
            alert("Invalid username or password. Use admin / admin");
        }
    }

    render() { 
        return ( 
            <div>
                <input
                    className="loginPage_text"
                    onChange={(event)=>{this.setState({ emailId: event.currentTarget.value });}}
                    type="text"
                    placeholder="Mobile number or Email"
                />
                <input
                    className="loginPage_text"
                    onChange={(event)=>{this.setState({ name: event.currentTarget.value });}}
                    type="text"
                    placeholder="Full Name"
                />
                
                <input
                    className="loginPage_text"
                    onChange={(event)=>{this.setState({ password: event.currentTarget.value });}}
                    type="password"
                    placeholder="Password"
                />
                <button className="login_button" onClick={this.newSignUp}>Sign up</button>
            </div>
         );
    }
}
 
export default SignUp;
