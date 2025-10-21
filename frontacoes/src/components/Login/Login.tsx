import {useState} from 'react';
import type { LoginData } from '../../interfaces/LoginData';
const Login = () => {
    const [loginData, setLoginData] = useState<LoginData>({
        email: '',
        password: ''
    });

    const handleLogin = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setLoginData({
            ...loginData,
            [name]: value
        });
    }

    const handleSubmit = (event: React.MouseEventHandler<HTMLButtonElement> | any) => {
        event.preventDefault();
        try{
            console.log("Chama api");
            // Aqui você pode chamar sua API de login
        } catch(e: Error | any){
            console.error("Login error: ", e.message);
        }
    }

    return (
        <>
            <div className="login-container">
                <div className="image-container">
''                <img src="https://github.com/qmclouca.png" alt="GitHub Avatar"/>
                </div>                
                <div className="spacer">
                    <h3>Mercado Fácil</h3>
                </div>
                <div className="LoginForm">
                    <form className="login-form-inline">
                        <input 
                            id = "text_mail"
                            type="text"
                            name="email"
                            placeholder="E-mail"
                            value={loginData.email}
                            onChange={handleLogin}
                        />
                    
                    <input
                        type="password"
                        name="password"
                        placeholder="Senha"
                        value={loginData.password}
                        onChange={handleLogin}
                    />
                    <button 
                        className="submit-button" 
                        onClick={handleSubmit}>
                        Entrar
                    </button>
                </form>
                </div>
            </div>
        </>
    );
}
export default Login;
