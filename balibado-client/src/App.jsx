import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to My React App!</h1>
      <p>
        Name: A-j Balibado <br />
        Email: ajbalibado123@gmail.com <br />
        Other Personal Info: {" "}
        <a 
          href='https://github.com/jychtzy'
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub Profile
        </a>
      </p>
      </header>
    </div>
  );
}

export default App;
