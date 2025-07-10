import React, { Component } from 'react';
import Post from '../Post';

// Import your images
import postImage1 from "../../images/post1.jpg";
import postImage2 from "../../images/post2.jpg";
import postImage3 from "../../images/post3.jpg";

import profile1 from "../../images/profile1.jpg";
import profile2 from "../../images/profile2.jpg";
import profile3 from "../../images/profile3.jpg";

class PostContainer extends Component {
    render() {
        return (
            <div>
                <Post 
                    userName="Anubhav"
                    postImage={postImage1}
                    profileImage={profile1}
                    likes="120"
                />
                <Post 
                    userName="Anuragini"
                    postImage={postImage2}
                    profileImage={profile2}
                    likes="89"
                />
                <Post 
                    userName="Anirudh"
                    postImage={postImage3}
                    profileImage={profile3}
                    likes="240"
                />
            </div>
        );
    }
}

export default PostContainer;
