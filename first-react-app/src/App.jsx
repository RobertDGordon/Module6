import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import PropsDisplayer from './components/PropsDisplayer'
import City from './components/City'
import Pet from './components/Pet'

function ExampleComponent() {
  return (
    <div className='ExampleComponent componentBox'>
      <h1>My Example Component</h1>
      <p>My first React component!</p>
    </div>
  )
}

const divStyle = {
  background: 'lightblue',
  padding: '1em',
  fontWeight: 'bold'
}

function Welcome(props) {
  return (
    <div style={divStyle}>
      <h3 style={{color: 'blue', textTransform: 'uppercase'}}>Welcome {props.name}</h3>
      {props.children}
      <h4>{props.date}</h4>
    </div>
  )
}

function App() {
  const [count, setCount] = useState(0)

  const spiderman = {
    name: 'Spiderman',
    alterEgo: 'Peter Parker',
    catchPhrase: 'With great power comes great responsibility'
  }

  const spideyJSX = (
    <div>
      <h3>{spiderman.name}</h3>
      <blockquote>{spiderman.catchPhrase}</blockquote><cite>{spiderman.alterEgo}</cite>
    </div>
  )

  const spideyJSXFragment = (
    <>
      <h3>{spiderman.name}</h3>
      <blockquote>{spiderman.catchPhrase}</blockquote><cite>{spiderman.alterEgo}</cite>
    </>
  )

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <PropsDisplayer reactLogo={reactLogo} buttonCount={count} />
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      
        {spideyJSX}
        {spideyJSXFragment}
      <ExampleComponent />
    
      {/* <Welcome name="students" /> */}
      <Welcome name="students" date="9/11/2005">
        <p>Children of welcome</p>
        <p>Children of welcome</p>
      </Welcome>

      <PropsDisplayer />
      <PropsDisplayer myProp="first prop" newProp="does this work"/>
      <PropsDisplayer prop1="first" prop2="second" prop3={3} />
      <PropsDisplayer name="Harry Styles" age={29} />
      <PropsDisplayer pets={["cat", "dog", "goldfish"]} />
      
      {/* <City name="Melbourne" state="VIC" /> */}

      <City name="Chicago" state="Illinois" country="USA" />

      <City name="Newcastle">
        <div>Newcastle is a harbour city in 
          the Australian state of New South Wales.</div>
        <div><strong>Population: </strong> 322,278 (2016)</div>
      </City>

      <Pet name="Gary" type="cat" colour="grey"/>
    </>
  )
}

export default App
