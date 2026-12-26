import { useState } from react;


function AboutPage() {
    return (
        <>
            <h1>About</h1>
            <p>Hello, there! <br/> How do you do?</p>
        </>
    );
}

function AdminPanel() {
    isLoggedIn = false;
    return (
        <div>
            {isLoggedIn && <AdminPanel />}
        </div>
    )
}

function MyButton() {

    // This is set for each MyButton component (like how session is defined for one but each gets its own)
    const [count, setCount] = useState(0);

    function handleClick() {
        setCount(count + 1);
    }

    return (
        <button className="btn" onClick={handleClick}>Clicked {count} times</button>
    );
}

export default function MyApp() {
    let context = {faveColor: 'blue'};
    return (
        <div>
            <h1
                style={{
                    color: context.faveColor
                }}
            >Welcome to my app</h1>
            <MyButton />
        </div>
    );
}

// Rendering lists
function ProductList() {
    const products = [
        { title: 'Cabbage', id: 1 },
        { title: 'Garlic', id: 2 },
        { title: 'Apple', id: 3 },
    ]

    // Use their IDs for React to know
    const listItems = products.map(product => 
        <li key={product.id}> 
            {product.title}
        </li>
    );

    return (
        <ul>{listItems}</ul>
    );
}