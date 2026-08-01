import logo from "./assets/logo.png";
import "./App.css";
import phone from "./assets/phone.png"

function App() {
  return (
    <div className="container">
      <header className="w-full flex items-center justify-around p-[30px]  ">
        <img src={logo} alt="" />
        <nav className="flex gap-[30px]">
          <ul className="flex items-center gap-[30px] text-gray-700">
            <li>Features</li>
            <li>Pricing</li>
            <li>Testimonals</li>
            <li>Instructions</li>
          </ul>
          <button className="px-[25px] py-[10px] bg-gray-900 border text-white">
            GET TEMPLATE
          </button>
        </nav>
      </header>
      <hr />
      <div className=" flex item-center justify-around     ">
        <div className=" flex flex-col justify-center items-center text-center gap-[20px] mb-[200px] ">
          <img src={logo} alt="" />
          <h1 className=' w-[470px] h-[119px] text-6xl '>The future of the digital videos.</h1>
          <p className='w-[394px] h-[72px] text-1xl '>
            The H(app)y app is the latest & greatest in phone photography. It's
            available in the App Store right now. Go check it out!
          </p>
          <div className=" flex gap-[30px]">
            <button className='px-[15px] py-[15px] bg-gray-900 text-white'>DOWNLOAD</button>
            <button className='px-[15px] py-[15px] bg-gray-900 text-white'  >READ MORE</button>
          </div>
        </div>
        <div>
          <img src={phone} alt="" />
        </div>
      </div>
    </div>
  );
}

export default App;
