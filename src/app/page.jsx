import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
  <div class="main">    
      <div className="hero">
          <div className="text">
            <h1>
              Unlock your Business<br></br>
              Potencial With Facebook &<br></br>
              Instagram Advertising<br></br>
            </h1>
            <h6>Facebook Premier Level Partner Agency</h6>
            <a href='#' className="pinkButton" id='big'>WORK WITH US</a>
          </div>

          <div>
            <img src="imagens/foguete.webp" alt="foguete"></img>
          </div>
        </div>

      <div/>  

      
        <div className="data">
          <div className="column">
            <img src="imagens/facebook.png" width="80"></img>
            <a>Facebook Premier<br></br>Level Agency Partner</a>
          </div>

          <div className="column">
            <img src="imagens/google.jpg" width="60"></img>
            <a>Google Endorsed<br></br>Marketing Parter</a>
          </div>

          <div className="column">
            <img src="imagens/forbes.png" width="60" id="F"></img>
            <a>Forbes Agency<br></br>Council Member</a>
          </div>
            
          <div className="column">
            <img src="imagens/inc 5000.webp" width="60"></img>
            <a>Inc. 5000<br></br>Fastest Growing Company</a>
          </div> 

          <div className="column">
            <a id="a100"><b>$100M</b></a>
            <a>In Annual<br></br>Digital Ad Spend</a>
          </div>  
            
          <div className="column">
            <a id="15"><b>15+</b></a> 
            <a>Years of Facebook<br></br>Adverting Experience</a>
          </div>

        </div>
      </div>
    </>
  );
}
