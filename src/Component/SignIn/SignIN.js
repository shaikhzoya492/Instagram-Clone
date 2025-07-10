import React, { Component } from 'react';
import "../LoginPage/LoginPage.css";

class SignIN extends Component {
    constructor(props) {
        super(props);
        this.state = {
            emailId: "",
            password: ""
        };
    }

    login = () => {
        const { emailId, password } = this.state;
        
        // Fixed username & password check
        if (emailId.trim() === "admin" && password.trim() === "admin") {
            localStorage.setItem("users", JSON.stringify({ username: "admin" }));
            window.location.href = "/"; // Go to home page instead of just reloading
        } else {
            alert("Invalid credentials! Use admin / admin");
        }
    }

    render() { 
        return ( 
            <div>
                <input 
                    className="loginPage_text" 
                    value={this.state.emailId}
                    onChange={(event) => this.setState({ emailId: event.currentTarget.value })} 
                    type="text" 
                    placeholder="Phone Number, Email or Username" 
                />
                <input 
                    className="loginPage_text" 
                    value={this.state.password}
                    onChange={(event) => this.setState({ password: event.currentTarget.value })}  
                    type="password" 
                    placeholder="Password" 
                />
                <button className="login_button" onClick={this.login}>Log In</button>
            </div> 
        );
    }
}
 
export default SignIN;
