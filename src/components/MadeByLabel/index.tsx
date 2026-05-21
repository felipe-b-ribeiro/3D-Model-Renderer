import { FaLinkedin } from "react-icons/fa6";
import { IoLogoGithub } from "react-icons/io5";
import { SC_MadeByLabel } from "./styles";

const Index = () => {
    return (
        <SC_MadeByLabel>
            <a href="https://www.linkedin.com/in/felipe-bitencourt-ribeiro-440398382/" target="blank">
                <FaLinkedin color="rgb(10, 102, 194)" size={30}/>
            </a>
            <a href="https://github.com/felipe-b-ribeiro" target="blank">
                <IoLogoGithub color="black"size={30}/>
            </a>
        </SC_MadeByLabel>
    );
};

export default Index;