import twitter from "/twitter.png"
import facebook from "/facebook.png"
import instagram from "/instagram.png"
import linkedin from "/linkedin-icon.png"
import github from "/github.png"

export default function Footer() {
  return (
    <footer>
      <a href=""><img src={twitter} alt="Twitter icon" /></a>
      <a href=""><img src={facebook} alt="Facebook icon" /></a>
      <a href=""><img src={instagram} alt="Instagram icon" /></a>
      <a href="" className="different-style"><img src={linkedin} alt="LinkedIn icon" /></a>
      <a href=""><img src={github} alt="GitHub icon" /></a>
    </footer>
  );
}