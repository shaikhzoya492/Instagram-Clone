import React, { Component } from 'react';
import './Suggestions.css';
import { Avatar } from '@mui/material';
import imageSrc1 from '../../images/pp1.jpeg'
import imageSrc2 from '../../images/pp2.jpg'
import imageSrc3 from '../../images/pp6.jpeg'
import imageSrc4 from '../../images/pp4.jpg'
import imageSrc5 from '../../images/pp5.jpg'

class Suggestions extends Component {   
    constructor(props) {
        super(props);
        this.state = {  }
    }
    render() { 
        return ( 
        <div>
            <div className="suggestions__container">
                <div className="suggestions__header">
                    <div>Suggestions For You</div>
                </div>
                <div className="suggestions__body">
                    <div className="suggestions__friends">
                        <Avatar src={imageSrc1} className="suggestions__image"/>
                        <div className="suggestions__username">Anubhav</div>
                    </div>
                    <div className="suggestions__friends">
                        <Avatar src={imageSrc2} className="suggestions__image"/>
                        <div className="suggestions__username">Mayank</div>
                    </div>
                    <div className="suggestions__friends">
                        <Avatar src={imageSrc3} className="suggestions__image"/>
                        <div className="suggestions__username">Anjali</div>
                    </div>
                    <div className="suggestions__friends">
                        <Avatar src={imageSrc4} className="suggestions__image"/>
                        <div className="suggestions__username">Kaushal</div>
                    </div>
                    <div className="suggestions__friends">
                        <Avatar src={imageSrc5} className="suggestions__image"/>
                        <div className="suggestions__username">Anirudh</div>
                    </div>
                </div>
            </div>
        </div> );
    }
}
 
export default Suggestions;