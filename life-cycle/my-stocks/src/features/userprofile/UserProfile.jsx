import react from 'react' ;
import React , {Component} from 'react';
class UserProfile extends Component
{
    constructor(props)
    {
        super(props);
        this.state = {user : null , loading :true};

    }

    componentDidMount()
    {
        fetch (`https://jsonplaceholder.typicode.com/users/${this.props.userId}`)
        .then(res => res.json())
        .then(data => this.setState({user : data , loading : false}))
    }

    render ()
    {
        if(this.state.loading) return  <p> Loading user ......</p>;
        return (
            <div>
                <h2>{this.state.user.name}
                <span>, Email : {this.state.user.email}</span>
                </h2>
            </div>
        );
    }
    
}
export default UserProfile