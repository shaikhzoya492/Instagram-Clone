import React, { Component } from 'react';
import './Home.css';
import NavBar from '../NavBar/NavBar';
import MainContent from '../MainContent/MainContent';

class Home extends Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    componentDidMount() {
        // If user presses browser back, log them out
        this.handlePopState = () => {
            localStorage.removeItem("users");
            window.location.href = "/";
        };

        window.addEventListener("popstate", this.handlePopState);
    }

    componentWillUnmount() {
        // Clean up event listener when leaving Home
        window.removeEventListener("popstate", this.handlePopState);
    }

    render() {
        return (
            <div>
                <NavBar />
                <MainContent />
            </div>
        );
    }
}

export default Home;
