
{/* <div id="parent">
   <div id="child">
      <h1>
         I am H1 Tag
      </h1>
   </div>
</div> */}

const parent=React.createElement("div",{id:"parent"},
   React.createElement("div",{id:"child"},
     [React.createElement("h1",{},"This is h1 tag for me"),
      React.createElement("h2",{},"This is h2 tag for me")]),
    React.createElement("div2",{id:"child"},
     [React.createElement("h1",{},"This is h1 tag for me"),
      React.createElement("h2",{},"This is h2 tag for me")]));

const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);


// const heading=React.createElement("h1",{id:"had"},"Hello This is my First React Code");
//     const root= ReactDOM.createRoot(document.getElementById("root"));
//     root.render(heading);