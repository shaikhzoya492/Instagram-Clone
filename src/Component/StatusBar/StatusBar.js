import React, { Component } from 'react';
import './StatusBar.css';
import { Avatar } from '@mui/material';

// Import your profile images
import statusimg from "../../images/dp1.jpg";
import statusimg1 from "../../images/dp3.jpeg";
import statusimg2 from "../../images/dp2.jpg";
import statusimg3 from "../../images/dp4.jpg";
import statusimg4 from "../../images/dp5.jpeg";
import statusimg5 from "../../images/dp7.jpeg";

class StatusBar extends Component {
    constructor(props) {
        super(props);
        this.state = { 
            statusList: []
        }
    }

    componentDidMount(){
        this.getData();
    }

    getData = () => {
        let data = [
            { username: "anindya_bunny", imageURL: statusimg },
            { username: "john_doe", imageURL: statusimg1 },
            { username: "sarah_lee", imageURL: statusimg2 },
            { username: "mike_will", imageURL: statusimg3 },
            { username: "emma_rose", imageURL: statusimg4 },
            { username: "chris_park", imageURL: statusimg5 }
        ];
        this.setState({ statusList: data });
    }   
    
    render() { 
        return ( 
            <div>
                <div className="statusbar__container">
                    {
                        this.state.statusList.map((item, index) => (
                            <div key={index} className="status">
                                <Avatar className="statusbar__status" src={item.imageURL} />
                                <div className="statusbar__text">{item.username}</div>
                            </div>
                        ))
                    }
                </div>
            </div>
        );
    }
}
 
export default StatusBar;
