import './App.css';
import { MdOutlineExplore } from "react-icons/md";
import { GiShoppingBag } from "react-icons/gi";
import { MdContactSupport } from "react-icons/md";
import { CiSearch } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { FaUserAlt } from "react-icons/fa";
import { US } from 'country-flag-icons/react/3x2';
import { FaAmbulance } from "react-icons/fa";
import { GiStarCycle } from "react-icons/gi";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { PiYoutubeLogoFill } from "react-icons/pi";
import pic from "./assets/privacy-certified.svg"

function App() {
  return (
    <div>
      <header>
        <ul className="header-left">
          <li><MdOutlineExplore style={{ color: "red" }} /> Explore</li>
          <li><GiShoppingBag style={{ color: "red" }} /> Shop</li>
          <li><MdContactSupport style={{ color: "red" }} />Support</li>
        </ul>
        <ul className="header-right">
          <li className="search"><CiSearch /><span>Search</span></li>
          <li><FaHeart /> </li>
          <li><FaShoppingCart /></li>
          <button><FaUserAlt /> Log in / signUp</button>
          <US title="United States" className="usa-flag" />
        </ul>
      </header>
      <div className="under-header">
        <ul>
          <li>
            <FaAmbulance style={{ color: "red", fontSize: "20px" }} />
            <span>
              <span className="partOne">Free shipping</span> on orders $50 or more.<span className="partTwo">Restrictions apply.</span>
            </span>
          </li>
          |
          <li>
            <GiStarCycle style={{ color: "red", fontSize: "20px" }} />
            <span>
              Redeem your <span className="partOne">My Nintendo Platinum Points</span> for <span className="partTwo">fun rewards</span>
            </span>
          </li>
        </ul>
      </div>
      <div>

      </div>
      <br/>
      <br/>
      <footer>
        <div>
          <ul>
            <span className="separator"></span>
            <li>
              <h3>About Nintendo</h3>
              <p>Careers</p>
              <p>Corporate Social Responsibility</p>
            </li>
            <span className="separator"></span>
            <li>
              <h3>Shop</h3>
              <p>Games</p>
              <p>Hardware</p>
              <p>Merchandise</p>
              <p>Sales and deals</p>
              <p>Exclusives</p>
              <p>Nintendo Switch Online</p>
              <p>Nintendo Store US</p>
            </li>
            <span className="separator"></span>
            <li>
              <h3>Orders</h3>
              <p>Order details</p>
              <p>Shipping info</p>
              <p>Refunds and returns</p>
              <p>FAQ</p>
            </li>
            <span className="separator"></span>
            <li>
              <h3>Support</h3>
              <p>Nintendo Switch 2</p>
              <p>Nintendo Switch</p>
              <p>Nintendo Account</p>
              <p>Apps and other products</p>
              <p>Other systems</p>
              <p>Repairs</p>
              <p>Nintendo product recycling</p>
              <p>Warranty</p>
              <p>Licensed product information</p>
            </li>
            <span className="separator-Two"></span>
            <li>
              <h3>Parents</h3>
              <p>Info for parents</p>
              <p>Parental controls</p>
            </li>
            <span className="separator-Two"></span>
            <li>
              <h3>Privacy</h3>
              <p>Privacy policy</p>
              <p>Cookies and interest-based ads</p>
            </li>
            <span className="separator-Two"></span>
            <li>
              <h3>Community guidelines</h3>
              <p>Community guidelines</p>
              <p>Online safety</p>
            </li>
            <span className="separator-Two"></span>
            <li>
              <h3>Documents and policies</h3>
              <p>Health and safety precautions</p>
              <p>Wireless regulatory info</p>
              <p>Supply chain transparency</p>
            </li>
          </ul>
        </div>
        <div className="social-media">
          <ul className="socialMedia-icons">
            <li><FaFacebook /></li>
            <li><FaInstagram /></li>
            <li><FaXTwitter /></li>
            <li><PiYoutubeLogoFill /></li>
          </ul>
          <ul>
            <li className="image"><img src={pic} /></li>
          </ul>
        </div>
        <div className="last-footer">
          <div>
            <p>© Nintendo. Games are property of their respective owners. Nintendo of America Inc. Headquarters are in Redmond, Washington, USA</p>
          </div>
          <div className="links">
            <p>Contact us</p>
            <p>Website feedback</p>
            <p>Terms of Use</p>
          </div>
          <div className="last-link">
            <p style={{ display: "flex", alignItems: "center", gap: "5px",  fontWeight: "bold" }}><US title="United States" style={{ width: "22px", borderRadius: "4px" }}  />English (United States)</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
