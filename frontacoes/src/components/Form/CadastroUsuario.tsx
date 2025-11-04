import { CadastroAPI} from "../../services/MercadoFacilAPI";
import {useState} from 'react';
import './CadastroUsuario.css'
import type { CadastroData } from "../../interfaces/Cadastrodata";

const CadastroUsuario = () => {

    const [cadastroData, setCadastroData] = useState<CadastroData>({
        name: '',
        email: '',
        password: '',
        role: '',
        
        street: '',
        number: '',
        complement: '',
        district: '',
        city: '',
        state: '',
        country: '',
        zipCode: '',
        neighborhood: '',

        observedShares: ''
    });

    const handleCadastro = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setCadastroData({
            ...cadastroData,
            [name]: value
        });
    }

    const handleSubmit = async (event: React.MouseEventHandler<HTMLButtonElement> | any) => {
            event.preventDefault();
            try{
                console.log("Json: ",cadastroData);
                const response = await CadastroAPI(cadastroData);
                
                if(response.data && response.status === 200){
                    
                    sessionStorage.setItem('token', response.data.token);
    
                } else {
                    alert("Falha no cadastro. Verifique suas credenciais.");
                }
            } catch(e: Error | any){
                console.error("register error: ", e.message);
            }
        }

    return (
        <>
            <section className="form">
                <div>
                    <section>
                        <h2>Dados Pessoais</h2>
                        <div>
                            <label htmlFor="name">Name: </label>
                            <input type="text" name="name" id="name" value={cadastroData.name} onChange={handleCadastro} required/>
                        </div>
                        <div>
                            <label htmlFor="email">Email: </label>
                            <input type="email" name="email" id="email" value={cadastroData.email} onChange={handleCadastro} required/>
                        </div>
                        <div>
                            <label htmlFor="password">Password </label>
                            <input type="password" name="password" id="password" value={cadastroData.password} onChange={handleCadastro} required/>
                        </div>
                        <div>
                            <label htmlFor="role">Role: </label>
                            <input type="text" name="role" id="role" value={cadastroData.role} onChange={handleCadastro} required/>
                        </div>
                        <div>
                            <label htmlFor="observedShares">Observed Shares:</label>
                            <input type="text" name="observedShares" id="observedShares" value={cadastroData.observedShares} onChange={handleCadastro} required/>
                        </div>
                    </section>
                    <section>
                        <h2>Endereço</h2>
                        <div>
                            <label htmlFor="street">Street: </label>
                            <input type="text" name="street" id="street" value={cadastroData.street} onChange={handleCadastro} required/>
                        </div>
                        <div>
                            <label htmlFor="number">Number: </label>
                            <input type="text" name="number" id="number" value={cadastroData.number} onChange={handleCadastro} required/>
                        </div>
                        <div>
                            <label htmlFor="complement">Complement: </label>
                            <input type="text" name="complement" id="complement" value={cadastroData.complement} onChange={handleCadastro} required/>
                        </div>
                        <div>
                            <label htmlFor="district">District: </label>
                            <input type="text" name="district" id="district" value={cadastroData.district} onChange={handleCadastro} required/>
                        </div>
                        <div>
                            <label htmlFor="city">City: </label>
                            <input type="text" name="city" id="city" value={cadastroData.city} onChange={handleCadastro} required/>
                        </div>
                        <div>
                            <label htmlFor="state">State: </label>
                            <input type="text" name="state" id="state" value={cadastroData.state} onChange={handleCadastro} required/>
                        </div>
                        <div>
                            <label htmlFor="country">Country: </label>
                            <input type="text" name="country" id="country" value={cadastroData.country} onChange={handleCadastro} required/>
                        </div>
                        <div>
                            <label htmlFor="zipCode">Zip Code: </label>
                            <input type="text" name="zipCode" id="zipCode" value={cadastroData.zipCode} onChange={handleCadastro} required/>
                        </div>
                        <div>
                            <label htmlFor="neighborhood">Neighborhood: </label>
                            <input type="text" name="neighborhood" id="neighborhood" value={cadastroData.neighborhood} onChange={handleCadastro} required/>
                        </div>
                    </section>
                </div>
                
                <button 
                    className="submit-button" 
                    onClick={handleSubmit}>
                    Cadastrar
                </button>
            </section>

        </>
    )
}
export default CadastroUsuario