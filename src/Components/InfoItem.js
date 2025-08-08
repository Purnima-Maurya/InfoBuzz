import React, { Component } from "react";

export class InfoItem extends Component {
    
    render() {
       let {title,description,imageUrl,newsUrl} =  this.props;
        return (

            <div className="my-3">
                <div className="card" style= {{width: "18rem"}}>
                    <img src={imageUrl ? imageUrl : "https://14383936669580136039.googlegroups.com/attach/25a9aa043ccfb/6.jpg?part=0.1&view=1&vt=ANaJVrGZYfYksTYLdb0I5Aj4hFYhaYsE1YoILC-qlCijeVcuXUby5d6zIA5jyHJ1MIjCt1yLTOOKve6Ot0rb-SabA7ISmhuWM9YEVDbYjp_4D0k4x1PU_9M"} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">{title}...</h5>
                        <p className="card-text">{description}...</p>
                        <a rel="noreferrer" href={newsUrl}  target="_blank" className="btn btn-sm btn-dark">Read More </a>
                    </div>
                </div>
            </div>
        )
    }
}

export default InfoItem;
