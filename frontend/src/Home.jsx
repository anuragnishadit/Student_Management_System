import { useState, useCallback, memo } from "react";
const button = memo(({ onClick, label }) => {
    console.log("rendering", label);
    return <button onClick={onClick}>{label}</button>
})
function Home() {
    const [count, setCount] = useState(0);
    const [other, setOther] = useState(0);
    const [other1, setOther1] = useState(0);
    const increment = useCallback(() => {
        setCount(c => c + 1)
    }, []);
    return (
        <div>
            <p>Count:{count}</p>
            <button onClick={increment}>Increment </button><br /><br />
            <button onClick={() => setOther(o => o + 1)}>Change other State({other})</button><br /><br />
            <button onClick={() => setOther1(o => o + 1)}>Change Other New State({other1})</button>
        </div>
    )
}
export default Home;

// here usecallback
// 1. you have 2 state : count, other
// 2. increment function is wrapped in usecallback with [] , so its refernce
// never change
// idea : when you click change