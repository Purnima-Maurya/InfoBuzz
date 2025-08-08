
import './App.css';

import React, { Component } from "react";
import NavBar from './Components/NavBar';
import Info from './Components/Info';

export default class App extends Component {
  render() {
    return (
     <div>
      <NavBar/>
      <Info/>
      </div>
    )
  
  }
}
