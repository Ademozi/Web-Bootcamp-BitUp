// // src/App.jsx
// import SignInPage from './components/SignInPage';
// import HomePage from './components/HomePage';

// export default function App() {
//   // Tomorrow, we will turn this into a React state variable `useState(false)`
//   // For today, change this manually to `true` or `false` to see the pages swap!
//   const isLoggedIn = true;

//   // This function won't actually trigger a render update until tomorrow
//   const handleSignIn = () => { console.log("Signing in..."); };
//   const handleSignOut = () => { console.log("Signing out..."); };

//   if (isLoggedIn) {
//     return <HomePage onSignOut={handleSignOut} />;
//   }
//   return <SignInPage onSignIn={handleSignIn} />;
// }

import React from "react";
import Button from "./components/Button";

export default function App() {
  function handleClick() {
    console.log("clicked");
  }
      return (<Button onClick={handleClick}>click me</Button>);
    
  }


