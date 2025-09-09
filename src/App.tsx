import React from 'react';
import logo from './logo.svg';
import './App.css';

import styles from "./Card.module.css";
import styled from "styled-components";
import Card from './Card';
 
 

const FancyButton = styled.button`
  background: purple;
  color: white;
  padding: 8px 16px;
  border-radius: 5px;
  cursor: pointer;
`;

function App() {
  return (
      <div className="appContainer">
      {/* Inline style */}
      <h1 style={{ color: "red", textAlign: "center" }}>Styling in React</h1>

      {/* CSS Module */}
      <Card/>


      <div className={styles.card}>CSS Module Example</div>

      {/* External CSS */}
      <div className="globalBox">This is styled with an external CSS file</div>

      {/* Styled Component */}
      <FancyButton>Styled Component</FancyButton>
    </div>
  );
}

export default App;
