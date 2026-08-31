import FoundersListItem from "../FoundersListItem/FoundersListItem"

function FoundersList({founders}){
  return (
    <>
      <h2>Our Criminals</h2>
      <ul>
        {founders.map( (founder) => {
          return <FoundersListItem
              key={founder.id}
              name={founder.name}
              title={founder.title}
              credential={founder.credential}
            />
        } )}
      </ul>
    </>
  )
}

export default FoundersList