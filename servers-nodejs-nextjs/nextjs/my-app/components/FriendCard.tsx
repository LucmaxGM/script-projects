

type FriendCardProps = {
    name: string;
    friendship: boolean;
    onDelete: ()=> void;
    ontoggle: ()=> void;
}


export default function FriendCard(props: FriendCardProps){


    return (
        <div className={` card ${props.friendship ? "friend" : "normal"}`}>
            <h4>Nombre: {props.name}</h4>
            <label>
                <input type="checkbox" checked={props.friendship}
                onChange={props.onToggle} />Amistad: {props.friendship ? "Si" : "No"}
                <button onClick={props.onDelete}
                className="deleteBtn">X</button>
            </label>
        </div>
    )
}