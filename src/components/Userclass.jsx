import React, { Component } from 'react'

export default class Userclass extends Component {
    constructor (props){
        super(props);
        console.log(props)

        this.state={
          count :0,


        }
    }
  render() {
    const {name,city} =this.props // destructing of props
    const {count}=this.state;
    return (
      <div className='user-card'>
        <h2>count: {count}</h2>
     
      <button onClick={()=>{
      this.setState({
        count : this.state.count +1,
        
      })
      }}>click</button>  
        <h2>Name:{name}</h2>
        
                {/* <h2>{this.props.mail}</h2>       //normal props
                 */}
                <h2>city:{city}</h2>
      </div>
    )
  }
}
