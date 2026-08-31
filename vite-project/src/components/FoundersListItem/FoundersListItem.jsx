function FoundersListItem({name = "NAME MISSING", title, credential}){
  // const {name} = props

  return (
    <li>
      <h3>{name}: {title}</h3>
      <p>{credential}</p>
    </li>
  )
}

export default FoundersListItem