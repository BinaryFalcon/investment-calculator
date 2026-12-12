export default function UserInput({
    initialInvestment,setInitialInvestment,annualInvestment,setAnnualInvestment,expectedReturn,setExpectedReturn,duration,setDuration
}){
    return (
        <section id = 'user-input'>
            <div className='input-group'>
                <p>
                    <label> Initial Investment</label>
                    <input 
                        type="number"
                        value={initialInvestment}
                        onChange={(event)=> setInitialInvestment(event.target.value)}/>
                </p>
                <p>
                    <label>Annual Investment</label>
                    <input 
                        type="number"
                        value={annualInvestment}
                        onChange={(event)=> setAnnualInvestment(event.target.value)}/>
                </p>
            </div>
            <div className = 'input-group'>
            <p>
                <label>Expected Return</label>
                <input 
                    type= "number"
                    value={expectedReturn}
                    onChange={(event) => setExpectedReturn(event.target.value)} />
                </p>
                <p>
                    <label>Duration</label>
                    <input 
                        type="number"
                        value={duration}
                        onChange={(event) => setDuration(event.target.value)}
                        />
                </p>
            </div>
        </section>

    );
}