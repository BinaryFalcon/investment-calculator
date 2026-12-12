import logo from '../assets/investment-calculator-logo.png';
export default function Header(){
    return (
        <header id ='header'>
            <img src={logo} alt='Logo that money-bag$$' />
            <h1>Alex Kline Investment Calculator</h1>
        </header>
    );
}