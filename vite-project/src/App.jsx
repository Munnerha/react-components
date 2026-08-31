import './App.css';

// Components
import NavBar from './components/Navbar/Navbar';
import FoundersListItem from './components/FoundersListItem/FoundersListItem';

const founders = [
  {
    name: 'Elizabeth Holmes',
    title: 'CEO',
    credential: 'MBA from SuperLegit University',
    id: 1,
  },
  {
    name: 'Sam Bankman-Fried',
    title: 'CFO',
    credential: 'CPA from TotallyReal State',
    id: 2,
  },
  {
    name: 'Matt Damon',
    title: 'CMO',
    credential: 'Was in that movie you saw',
    id: 3,
  },
  {
    name: 'Monkey D. Luffy',
    title: 'Capitan',
    credential: 'Straw hat factory',
    id: 4,
  },
];

function App () {
  return (
    <>
      <NavBar hello={5+5} bye={4 > 4}/>
      {/* WE DONT DO THIS --- NavBar({application, user, student}) */}

      <main>
        <h1>Welcome to Hyperbo.ly</h1>
        <h2>The future is firmly in front of us!</h2>
        <p>If you can't explain it to a fifth-grader, our product does it.</p>
      </main>

      {/* Founders Section */}
      <h2>Our Criminals</h2>
      <ul>
        {founders.map( (founder, idx) => {
          return <FoundersListItem
              key={founder.id}
              name={founder.name}
              title={founder.title}
              credential={founder.credential}
            />
        } )}
      </ul>

    </>
  );
};

export default App;