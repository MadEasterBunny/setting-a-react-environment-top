export default function Test() {
    return(
    <>
    <h1>Test title</h1>
        <svg>
        <circle cx="25" cy="75" r="20" stroke="green" strokeWidth="2" />
        </svg>
        <form>
            <input type="text" />
        </form>
    </>
    );
}

function ListItem(props) {
    return <li>{props.animal}</li>
}

export function List(props) {
    return(
        <>
            {!props.animals && <div>Loading...</div>}                
            {props.animals && props.animals.length === 0 && <div>The are no animals in the list!</div>}
            {props.animals && props.animals.length > 0 && (
                <ul>
                {props.animals.map((animal) => {
                    return <li key={animal}>{animal}</li>;
                })}
                </ul>
            )}
        </>
    );
}