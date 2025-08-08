import React, { Component } from "react";
import InfoItem from "./InfoItem";

export class Info extends Component {
  
  constructor() {
    super();
    console.log("Contructor from News Component");
    this.state = {
      articles: [],
      loading: false
    }

    
  }
  async componentDidMount(){
  let url = "https://newsapi.org/v2/top-headlines?sources=TechRadar,WIRED,Gizmodo,engadget,ArsTechnica,DigitalTrends,The%20Next%20Web,Hacker%20News&apiKey=759363c402a84d77a7f9bea229ab99cd" ;
  let data = await fetch(url);
  let parsedData = await data.json()
  console.log(parsedData);
  this.setState({articles: parsedData.articles});

}

handlePrevClick = () => {
  // Add logic for previous click if needed
}

handleNextClick = () => {
  this.setState({
    page: this.state.page + 1
  })
}

  render() { 
    return (
    
    <div>
        < div className="container my-3">
        <h1 className="text-center">InfoBuzz - Scroll Less, Know More </h1>
      
        <div className="row">
        {this.state.articles.map((element) => {
          return  <div className="col md-4" key={element.url}>
        <InfoItem  title={element.title?.slice(0, 40) ||" "} description = {element.description?.slice(0, 88) ||  "No description available"} imageUrl={element.urlToImage} newsUrl={element.url} />
        </div>
       
       })}
        
         </div>
         <div className="container d-flex justify-content-between">
          <button disabled={this.state.page<=1} type="button" class="btn btn-dark" onClick={this.handlePrevClick}> &larr; Previous</button>
          <button disabled={this.state.page + 1 > Math.ceil(this.state.totalResult/20)} type="button" class="btn btn-dark" onClick={this.handleNextClick}>Next &rarr; </button>


         </div>
  
        </div>
    </div>

) 
  }
}

export default Info;
