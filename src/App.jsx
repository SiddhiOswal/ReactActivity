import './App.css'
import Usercard from './components/Usercard'
import taylor from './assets/tswift.png'
import taylorimg from './assets/Img2.png'
import taylorimg1 from './assets/Img3.png'
import taylorimg2 from './assets/Img4.png'
function App() {
  return (
    <div className='container'>
      <Usercard name="Taylor Swift" info="The Music Industry" imagePath={taylor}/>
      <Usercard name="Mastermind" info="The Grammy winner" imagePath={taylorimg}/>
      <Usercard name="Motherr" info="The Fav person of Swifties"imagePath={taylorimg1}/>
      <Usercard name="Queen" info="The Healer"imagePath={taylorimg2}/>
    </div>
  )
}

export default App
