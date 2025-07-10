import React, { Component } from 'react';
import Post from '../Post/Post';

class MainPage extends Component {
    constructor(props) {
        super(props);
        this.state = {
            postArray: [
                {
                    profileImage: "https://i.pinimg.com/736x/0d/84/0a/0d840aa8a6b76ebdebd2924f55e773e1.jpg",
                    userName: "Harshad chopda",
                    postImage: "https://img.serialgossip.com/2018/11/24/gossip-1543023816.jpg",
                    likes: 120
                },
                {
                    profileImage: "https://randomuser.me/api/portraits/women/22.jpg",
                    userName: "JaneSmith",
                    postImage: "https://res.cloudinary.com/dtljonz0f/image/upload/c_auto,ar_4:3,w_3840,g_auto/f_auto/q_auto/v1/shutterstock_2118458942_ss_non-editorial_jnjpwq?_a=BAVAZGE70",
                    likes: 89
                },
                {
                    profileImage: "https://randomuser.me/api/portraits/men/33.jpg",
                    userName: "MikeRoss",
                    postImage: "https://static1.squarespace.com/static/6564afb4f0851760cfcdde58/t/65a6da92676f4671557f23cf/1705433746287/Harini-Aswin-MCC-Hall-Chennai-0609+-+Copy.jpg?format=1500w",
                    likes: 150
                }
            ]
        };
    }

    render() {
        return (
            <div>
                {this.state.postArray.map((item, index) => (
                    <Post
                        key={index}
                        profileImage={item.profileImage}
                        userName={item.userName}
                        postImage={item.postImage}
                        likes={item.likes}
                    />
                ))}
            </div>
        );
    }
}

export default MainPage;
