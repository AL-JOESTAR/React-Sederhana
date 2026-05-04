import './App.css'
import testImg from './assets/test.png'

function App () {
  return (
    <>
    <div className='container1'>
    <div className="box1">
      <div className='text1'>
      <h1>LOREM IPSUM</h1>
      <p>lorem ipsum dolor sit ament ksoakodaskodaiopsanfan</p>
      </div>
    </div>
    <div className="box2">
      <img src={testImg} alt="" />
    </div>
    </div>

    <div className='box3'>
      <p>LOREM IPSUM</p>
    </div>

    <div className='container2'>
    <div className='box4'>
      ini lorem ipsum aja deh
    </div>
    </div>
    </>
  )
}

export default App