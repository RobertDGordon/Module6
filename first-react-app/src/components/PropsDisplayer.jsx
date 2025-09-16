function PropsDisplayer(props) {
  
  const stringProps = JSON.stringify(props)

  console.log('PropsDisplayer:', props.myProp, props.prop1)

  if (props.pets){
    console.log('PropsDisplayer 2:', props.pets[0])
  }
  
  return (
    <div>
      <h2>Check out my props!</h2>
      <h3>{stringProps}</h3>
      <h4>{props.myProp}</h4>
      <p>Name: {props.name} is {props.age} years old.</p>
    </div>
  )
}

export default PropsDisplayer