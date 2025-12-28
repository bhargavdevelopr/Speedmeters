// Write your code here
import {Component} from 'react'

import './index.css'

class Speedometer extends Component {
  state = {count: 0}

  Accelerate = () => {
    this.setState(prevState => ({count: prevState.count + 10}))
  }

  Brake = () => {
    this.setState(prevState => ({count: prevState.count - 10}))
  }

  render() {
    const {count} = this.state
    return (
      <div className="app-container ">
        <h1 className="app-heading ">Speedometer</h1>
        <img
          src="https://assets.ccbp.in/frontend/react-js/speedometer-img.png"
          className="image"
          alt="speedometer"
        />
        <div className="bottom-container">
          <h1 className="speed-heading">Speed is {count}mph</h1>
          <p className="speed-description">
            Min Limit is 0mph, Max Limit is 200mph
          </p>
          <div>
            <button className="button accelerate" onClick={this.Accelerate}>
              Accelerate
            </button>
            <button className="button brake" onClick={this.Brake}>
              Apply Brake
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export default Speedometer
