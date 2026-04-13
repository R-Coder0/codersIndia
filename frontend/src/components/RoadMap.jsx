import React from "react";
import "./RoadMap.css";

const RoadMap = () => {
    return (
       <>
      




<div class="rightbox">
  <div class="rb-container">
    <ul class="rb">
      <li class="rb-item" ng-repeat="itembx">
        <div class="timestamp">
        1.Front-End Fundamentals<br/> 
        </div>
        <div class="item-title">HTML, CSS, and JavaScript Basics DOM Manipulation and Event Handling</div>

      </li>
      <li class="rb-item" ng-repeat="itembx">
        <div class="timestamp">
        2.Front-End Frameworks
        </div>
        <div class="item-title">React.js, Angular, or Vue.js Building Dynamic User Interfaces</div>

      </li>

      <li class="rb-item" ng-repeat="itembx">
        <div class="timestamp">
          3.Responsive Web Design
        </div>
        <div class="item-title">CSS Frameworks like Bootstrap Ensuring Compatibility Across Devices.</div>

      </li>


      
      <li class="rb-item" ng-repeat="itembx">
        <div class="timestamp">
          4.Back-End Basics
        </div>
        <div class="item-title">Core Python and Object-Oriented Programming (OOP) Concepts Handling HTTP Requests and Responses</div>

      </li>

      <li class="rb-item" ng-repeat="itembx">
        <div class="timestamp">
          5.Server-Side Development
        </div>
        <div class="item-title">Frameworks like Django, Flask, or other Python frameworks Implementing Business Logic</div>

      </li>

      <li class="rb-item" ng-repeat="itembx">
        <div class="timestamp">
         6.RESTful API Development
        </div>
        <div class="item-title">Designing and Building APIs Handling JSON Data and HTTP Methods</div>

      </li>

      <li class="rb-item" ng-repeat="itembx">
        <div class="timestamp">
         7.Database Management
        </div>
        <div class="item-title">SQL (Structured Query Language) Basics Database Design and Management</div>

      </li>

      <li class="rb-item" ng-repeat="itembx">
        <div class="timestamp">
          8.ORM (Object-Relational Mapping)
        </div>
        <div class="item-title">Tools like SQLAlchemy for efficient mapping of Python objects to database tables</div>

      </li>

    </ul>

  </div>
</div>

        </>
      );
};

export default RoadMap;
